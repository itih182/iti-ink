<#
  Publica o site no GitHub Pages (domínio https://itinktattoo.com.br/).

  Uso:
    .\deploy.ps1 -Message "fix: complete domain migration and SEO schema audit"

  O script valida o SEO local, commita e envia para main.
#>
param(
  [string]$Message = 'chore: publish site'
)

$ErrorActionPreference = 'Stop'

Push-Location $PSScriptRoot
try {
  node tests/verify-seo-perf.mjs
  if ($LASTEXITCODE -ne 0) { throw 'SEO checks failed' }

  git add -A
  git commit -q -m $Message
  if ($LASTEXITCODE -ne 0) { throw 'commit failed or nothing to commit' }

  git push origin main
  Write-Host ''
  Write-Host 'Publicado. O site fica em:' -ForegroundColor Green
  Write-Host '  https://itinktattoo.com.br/' -ForegroundColor Cyan
}
finally {
  Pop-Location
}
