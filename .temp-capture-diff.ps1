$base = "2c675fd16fa451902a67ffaec8b920a1fe5b16bc1a42ee8b35b8f52944130d62"
$diffPath = Join-Path $env:TEMP ("ezm11-diff-" + [guid]::NewGuid().ToString("N") + ".patch")
git diff --binary --no-ext-diff --unified=3 $base -- . | Set-Content -Encoding utf8 -Path $diffPath
$paths = git ls-files --others --exclude-standard
foreach ($path in $paths) {
  if ($path -like "*node_modules*" -or $path -like "*.next*" -or $path -like "*dist/*" -or $path -eq ".vscode/tasks.json" -or $path -eq ".temp-capture-diff.ps1") {
    continue
  }
  $patch = git diff --binary --no-ext-diff --no-index --unified=3 -- /dev/null $path 2>$null
  $patch | Add-Content -Encoding utf8 -Path $diffPath
}
Write-Output $diffPath
(Get-Item $diffPath).Length
