$ErrorActionPreference = "Stop"
$cmsDirectory = $PSScriptRoot
$python = Join-Path $cmsDirectory '.venv/Scripts/python.exe'
$secretFile = Join-Path $cmsDirectory '.secret-key'
$manage = Join-Path $cmsDirectory 'manage.py'

if (!(Test-Path -LiteralPath $secretFile)) {
    $secret = & $python -c 'import secrets; print(secrets.token_urlsafe(48))'
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    Set-Content -LiteralPath $secretFile -Value $secret -NoNewline
}

$env:CMS_SECRET_KEY = Get-Content -LiteralPath $secretFile -Raw
$env:CMS_DEBUG = '1'

& $python $manage migrate
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $python $manage import_content
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

& $python $manage runserver 127.0.0.1:8000
