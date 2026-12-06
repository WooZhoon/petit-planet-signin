// 쁘띠플래닛(hyg) 일일 출석체크 자동화
// API: sg-act-public-api.hoyolab.com/event/luna/hyg/os — GET /info, GET /home, POST /sign
// 헤더 x-rpc-signgame: hyg 필수 (없으면 -500001). 쿠키는 브라우저 HoYoLAB 로그인 것을 그대로 사용.
const API = 'https://sg-act-public-api.hoyolab.com/event/luna/hyg/os';
const ACT_ID = 'e202611201450041';
// 브라우저 언어 → HoYoLAB lang (보상 이름 등 API 응답 언어)
const LANG = (() => {
  const ui = chrome.i18n.getUILanguage().toLowerCase();
  if (ui.startsWith('zh')) return /tw|hk|hant/.test(ui) ? 'zh-tw' : 'zh-cn';
  const map = { ko: 'ko-kr', ja: 'ja-jp', en: 'en-us', de: 'de-de', es: 'es-es', fr: 'fr-fr', id: 'id-id', it: 'it-it', pt: 'pt-pt', ru: 'ru-ru', th: 'th-th', tr: 'tr-tr', vi: 'vi-vn' };
  return map[ui.split('-')[0]] || 'en-us';
})();
const t = (key, ...subs) => chrome.i18n.getMessage(key, subs.map(String));
const PAGE_URL = `https://act.hoyolab.com/planet/mx-community/signin/index.html?hyl_auth_required=true&hyl_presentation_style=fullscreen&lang=${LANG}#/pages/index?act_id=${ACT_ID}&biz=planet`;
const PERIOD_MIN = 60;
const MAX_LOG = 60;

const RC_ALREADY = -5003;
const RC_NOT_LOGGED_IN = [-100, 10001, -10001];

async function api(path, { method = 'GET', body } = {}) {
  const url = new URL(`${API}/${path}`);
  if (method === 'GET') { url.searchParams.set('lang', LANG); url.searchParams.set('act_id', ACT_ID); }
  const res = await fetch(url, {
    method,
    credentials: 'include',
    headers: { 'x-rpc-signgame': 'hyg', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

async function writeLog(trigger, msg, state) {
  const time = new Date().toLocaleString();
  const { history = [] } = await chrome.storage.local.get('history');
  await chrome.storage.local.set({
    history: [{ time, trigger, msg }, ...history].slice(0, MAX_LOG),
    lastRun: { time, state, msg },
  });
  const badge = { ok: ['', '#3c9'], fail: ['!', '#e44'], login: ['?', '#e90'], captcha: ['!', '#e90'] }[state];
  await chrome.action.setBadgeText({ text: badge[0] });
  await chrome.action.setBadgeBackgroundColor({ color: badge[1] });
}

// 오늘 보상 이름 (total_sign_day번째 칸)
async function todayAward(day) {
  try {
    const home = await api('home');
    const a = home.data?.awards?.[day - 1];
    return a ? ` — ${a.name} ×${a.cnt}` : '';
  } catch { return ''; }
}

let running = null;
async function run(trigger) {
  if (running) return running;
  running = (async () => {
    try {
      const info = await api('info');
      if (RC_NOT_LOGGED_IN.includes(info.retcode)) {
        return writeLog(trigger, t('needLogin', `${info.retcode} ${info.message}`), 'login');
      }
      if (info.retcode !== 0) return writeLog(trigger, t('infoFail', `${info.retcode} ${info.message}`), 'fail');
      if (info.data.is_sign) {
        // 이미 출석한 날은 로그를 하루 한 번만 남긴다
        const { lastRun } = await chrome.storage.local.get('lastRun');
        if (trigger === 'auto' && lastRun?.state === 'ok' && lastRun.day === info.data.today) return;
        await writeLog(trigger, t('already', info.data.today, info.data.total_sign_day), 'ok');
        return markDay(info.data.today);
      }

      const sign = await api('sign', { method: 'POST', body: { act_id: ACT_ID, lang: LANG } });
      const risk = sign.data?.gt_result;
      if (sign.retcode === 0 && risk?.is_risk) {
        return writeLog(trigger, t('captcha'), 'captcha');
      }
      if (sign.retcode === 0 || sign.retcode === RC_ALREADY) {
        const day = info.data.total_sign_day + (sign.retcode === 0 ? 1 : 0);
        await writeLog(trigger, t('done', info.data.today, day, await todayAward(day)), 'ok');
        return markDay(info.data.today);
      }
      if (RC_NOT_LOGGED_IN.includes(sign.retcode)) {
        return writeLog(trigger, t('needLogin', `${sign.retcode} ${sign.message}`), 'login');
      }
      return writeLog(trigger, t('signFail', `${sign.retcode} ${sign.message}`), 'fail');
    } catch (e) {
      return writeLog(trigger, t('error', e.message), 'fail');
    }
  })().finally(() => { running = null; });
  return running;
}

async function markDay(day) {
  const { lastRun } = await chrome.storage.local.get('lastRun');
  await chrome.storage.local.set({ lastRun: { ...lastRun, day } });
}

function schedule() {
  chrome.alarms.create('signin', { delayInMinutes: 1, periodInMinutes: PERIOD_MIN });
}

chrome.runtime.onInstalled.addListener(() => { schedule(); run('install'); });
chrome.runtime.onStartup.addListener(() => { schedule(); run('startup'); });
chrome.alarms.onAlarm.addListener(a => { if (a.name === 'signin') run('auto'); });
chrome.runtime.onMessage.addListener((msg, _s, reply) => {
  if (msg === 'run') { run('manual').then(() => reply(true)); return true; }
  if (msg === 'page') { chrome.tabs.create({ url: PAGE_URL }); }
});
