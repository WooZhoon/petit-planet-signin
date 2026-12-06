const $ = id => document.getElementById(id);
const t = key => chrome.i18n.getMessage(key);
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
// 트리거는 키(auto 등)로 저장, 1.0.0 기록은 한국어 그대로라 번역 없으면 원문 표시
const trig = k => t('trig_' + k) || k;
$('ver').textContent = 'v' + chrome.runtime.getManifest().version;

async function render() {
  const { lastRun, history = [] } = await chrome.storage.local.get(['lastRun', 'history']);
  if (lastRun) {
    $('status').textContent = `${lastRun.msg} · ${lastRun.time}`;
    $('status').className = lastRun.state;
  }
  $('history').replaceChildren(...history.map(h => {
    const li = document.createElement('li');
    li.textContent = h.msg;
    const s = document.createElement('small');
    s.textContent = `${h.time} · ${trig(h.trigger)}`;
    li.append(s);
    return li;
  }));
}

$('run').onclick = async () => {
  $('run').disabled = true;
  await chrome.runtime.sendMessage('run');
  $('run').disabled = false;
  render();
};
$('page').onclick = () => chrome.runtime.sendMessage('page');
render();
