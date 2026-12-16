# Aperçu du site sur ton PC, sans rien installer.
# Lance :  powershell -ExecutionPolicy Bypass -File site\apercu.ps1
# puis ouvre http://localhost:8642/site/ (Ctrl+C pour arrêter).
# Le serveur n'écoute que sur ton PC (localhost), personne d'autre n'y a accès.
param([int]$Port = 8642)

$racine = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$types = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"; ".js" = "text/javascript; charset=utf-8"
  ".md" = "text/markdown; charset=utf-8"; ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"; ".gif" = "image/gif"; ".svg" = "image/svg+xml"; ".ico" = "image/x-icon"
}
$ecoute = New-Object System.Net.HttpListener
$ecoute.Prefixes.Add("http://localhost:$Port/")
$ecoute.Start()
Write-Host "Site en ligne sur ton PC : http://localhost:$Port/site/  (Ctrl+C pour arreter)"
try {
  while ($ecoute.IsListening) {
    $ctx = $ecoute.GetContext()
    try {
    $chemin = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
    if ($chemin -eq "" -or $chemin.EndsWith("/")) { $chemin += "index.html" }
    $fichier = [IO.Path]::GetFullPath((Join-Path $racine $chemin))
    $reponse = $ctx.Response
    if (Test-Path $fichier -PathType Container) {
      $reponse.Redirect($ctx.Request.Url.AbsolutePath + "/")
    } elseif ($fichier.StartsWith($racine) -and (Test-Path $fichier -PathType Leaf)) {
      $octets = [IO.File]::ReadAllBytes($fichier)
      $ext = [IO.Path]::GetExtension($fichier).ToLower()
      $reponse.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" }
      $reponse.Headers.Add("Cache-Control", "no-cache")
      $reponse.ContentLength64 = $octets.Length
      $reponse.OutputStream.Write($octets, 0, $octets.Length)
    } else {
      $reponse.StatusCode = 404
    }
    } catch { Write-Host $_ } finally { $ctx.Response.Close() }
  }
} finally {
  $ecoute.Stop()
}
