$word = New-Object -ComObject Word.Application
$word.Visible = $false
$docs = Get-ChildItem -Path "c:\Users\user\Desktop\3-son" -Filter "*.doc"
foreach ($d in $docs) {
    if ($d.Name -notlike "*zam_direktorlar*") {
        Write-Host "Found File 1: $($d.FullName)"
        $doc = $word.Documents.Open($d.FullName)
        $text = $doc.Content.Text
        $text | Out-File -FilePath "c:\Users\user\Desktop\3-son\info_texnikum.txt" -Encoding utf8
        $doc.Close()
        Write-Host "Saved info_texnikum.txt"
    }
}
$word.Quit()
