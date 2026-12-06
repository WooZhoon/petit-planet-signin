# 스토어 업로드용 zip 생성: dist/petit-planet-signin-v<버전>.zip
# 사용: powershell -File build.ps1
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$version = (Get-Content manifest.json -Raw -Encoding UTF8 | ConvertFrom-Json).version
$files = @('manifest.json', 'rules.json', 'background.js', 'popup.html', 'popup.js') +
  (Get-ChildItem icons -File | ForEach-Object { "icons/$($_.Name)" }) +
  (Get-ChildItem _locales -Recurse -File | ForEach-Object { '_locales/' + $_.Directory.Name + '/' + $_.Name })
New-Item -ItemType Directory -Force dist | Out-Null
$out = Join-Path $PSScriptRoot "dist/petit-planet-signin-v$version.zip"
if (Test-Path $out) { Remove-Item $out }
# Compress-Archive(5.1)는 경로를 역슬래시로 넣어서 직접 만든다
$zip = [IO.Compression.ZipFile]::Open($out, 'Create')
try {
  foreach ($f in $files) {
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $PSScriptRoot $f), $f) | Out-Null
  }
} finally { $zip.Dispose() }
Write-Output "생성: dist/petit-planet-signin-v$version.zip ($($files.Count)개 파일)"
