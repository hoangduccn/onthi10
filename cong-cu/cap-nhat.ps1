# Cài đặt, cập nhật, quay về bản trước cho phần mềm ôn thi. Chạy bằng Windows PowerShell có sẵn trong máy.
#   -Viec kiem : hỏi xem có bản mới không
#   -Viec chay : tải bản mới, chạy thử, lỗi thì tự quay lại bản đang dùng
#   -Viec lui  : quay về bản trước lần cập nhật gần nhất
#   -Viec cai  : cài lần đầu (tải Electron, tạo biểu tượng)
param([ValidateSet('kiem','chay','lui','cai')][string]$Viec = 'chay', [switch]$May)
$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'
try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false } catch {}
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
$GOC = Split-Path $PSScriptRoot -Parent; $NHA = Split-Path $GOC -Parent; $DIEN = Join-Path $NHA 'electron'; $TRUOC = Join-Path $NHA 'ban-truoc.txt'
function Noi($t) { if (-not $May) { Write-Host $t } }
function Ket($o) {
  if ($May) { Write-Output ('KETQUA:' + ($o | ConvertTo-Json -Compress -Depth 5)) }
  elseif ($o.ok) { Write-Host ''; Write-Host $o.tin -ForegroundColor Green }
  else { Write-Host ''; Write-Host ('Chưa xong: ' + $o.loi) -ForegroundColor Red; Write-Host 'Bản đang dùng vẫn chạy bình thường.' }
  if (-not $May -and -not $env:ONTHI_KHONGHOI) { Write-Host ''; Read-Host 'Nhấn Enter để đóng' | Out-Null }
  if ($o.ok) { exit 0 } else { exit 1 }
}
function TimGit { $g = Get-Command git -ErrorAction SilentlyContinue; if ($g) { return $g.Source }; foreach ($p in @("$env:ProgramFiles\Git\cmd\git.exe", "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe")) { if (Test-Path $p) { return $p } }; throw 'Máy chưa có Git. Chạy lại file cai-dat.cmd.' }
function ChayGit {
  $cu = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
  try { $r = & $script:git -C $GOC @args 2>&1 | ForEach-Object { "$_" }; $ma = $LASTEXITCODE } finally { $ErrorActionPreference = $cu }
  if ($ma -ne 0) { throw ('Git báo: ' + ($r -join ' ')) }
  return $r
}
function DocBan($nhanh) { $t = (ChayGit show "${nhanh}:cap-nhat.json") -join "`n"; return ($t | ConvertFrom-Json) }
function DocDien { return ((Get-Content (Join-Path $GOC 'dien.txt') -TotalCount 1).Trim() -split '\s+') }
function FileChay($ban) { return (Join-Path $DIEN "$ban\OnThi10.exe") }
# Electron là phần chạy cửa sổ, tải một lần từ trang phát hành chính thức và đối chiếu mã SHA-256
function TaiDien {
  $d = DocDien; $ban = $d[0]; $ma = $d[1]; $exe = FileChay $ban; if (Test-Path $exe) { return $exe }
  Noi "Đang tải phần chạy cửa sổ (Electron $ban, khoảng 130 MB)..."
  New-Item -ItemType Directory -Force $DIEN | Out-Null
  $zip = Join-Path $DIEN "$ban.zip"; $tam = Join-Path $DIEN "$ban.tam"
  Invoke-WebRequest -UseBasicParsing "https://github.com/electron/electron/releases/download/v$ban/electron-v$ban-win32-x64.zip" -OutFile $zip
  if ((Get-FileHash $zip -Algorithm SHA256).Hash -ne $ma) { Remove-Item $zip -Force; throw 'File tải về không đúng mã kiểm tra. Thử lại sau.' }
  if (Test-Path $tam) { Remove-Item $tam -Recurse -Force }
  Expand-Archive $zip $tam -Force; Rename-Item (Join-Path $tam 'electron.exe') 'OnThi10.exe'; Move-Item $tam (Join-Path $DIEN $ban); Remove-Item $zip -Force
  return $exe
}
# Chạy thử ẩn bằng dữ liệu tạm: dựng mọi màn hình, sinh mọi dạng bài
function ChayThu($exe) {
  Noi 'Đang chạy thử bản này, khoảng nửa phút...'
  $bc = Join-Path ([IO.Path]::GetTempPath()) ("onthi-" + [guid]::NewGuid().ToString('N') + '.json'); $env:ONTHI_BAOCAO = $bc
  try {
    $p = Start-Process -FilePath $exe -ArgumentList @("`"$GOC`"", '--kiem-tra') -PassThru -WindowStyle Hidden; $null = $p.Handle
    if (-not $p.WaitForExit(300000)) { $p.Kill(); return 'Chạy thử quá lâu.' }
    if (-not (Test-Path $bc)) { return 'Phần mềm không mở được lúc chạy thử.' }
    $k = Get-Content $bc -Raw -Encoding UTF8 | ConvertFrom-Json; if ($k.ok) { return '' }
    return ('Chạy thử thấy lỗi: ' + (@($k.loi)[0..1] -join '; '))
  } finally { Remove-Item $bc -Force -ErrorAction SilentlyContinue; Remove-Item Env:ONTHI_BAOCAO -ErrorAction SilentlyContinue }
}
function SaoLuu { $f = Join-Path $NHA 'dulieu\ho-so.json'; if (Test-Path $f) { $d = Join-Path $NHA 'dulieu\sao-luu'; New-Item -ItemType Directory -Force $d | Out-Null; Copy-Item $f (Join-Path $d ('truoc-cap-nhat-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.json')) } }
# Tạo biểu tượng bằng tên không dấu rồi mới đổi sang tên có dấu, vì WScript không ghi được tên có dấu
function BieuTuong($exe) {
  $ban = $env:ONTHI_MANHINH; if (-not $ban) { $ban = [Environment]::GetFolderPath('Desktop') }
  $w = New-Object -ComObject WScript.Shell; $ico = Join-Path $GOC 'vo\bieu-tuong.ico'
  $ds = @(@('onthi10-mo', 'Ôn thi vào 10', $exe, "`"$GOC`""), @('onthi10-capnhat', 'Cập nhật ôn thi', "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe", "-NoProfile -ExecutionPolicy Bypass -File `"$(Join-Path $GOC 'cong-cu\cap-nhat.ps1')`" -Viec chay"))
  foreach ($x in $ds) { $tam = Join-Path $ban ($x[0] + '.lnk'); $that = Join-Path $ban ($x[1] + '.lnk'); $s = $w.CreateShortcut($tam); $s.TargetPath = $x[2]; $s.Arguments = $x[3]; $s.WorkingDirectory = $NHA; $s.IconLocation = $ico; $s.Save(); Move-Item $tam $that -Force }
}
try {
  $git = TimGit; if (-not (Test-Path (Join-Path $GOC '.git'))) { throw 'Thư mục phần mềm không phải bản tải từ GitHub.' }
  $env:GIT_TERMINAL_PROMPT = '0'
  if ($Viec -eq 'cai') {
    $exe = TaiDien; $l = ChayThu $exe; if ($l) { throw $l }; New-Item -ItemType Directory -Force (Join-Path $NHA 'dulieu') | Out-Null; BieuTuong $exe
    Ket @{ ok = $true; ban = @(DocBan 'HEAD')[0].ban; tin = 'Cài xong. Mở biểu tượng "Ôn thi vào 10" ngoài màn hình nền.' }
  }
  if ($Viec -eq 'lui') {
    if (-not (Test-Path $TRUOC)) { throw 'Chưa có bản trước để quay về.' }
    $dich = (Get-Content $TRUOC -TotalCount 1).Trim(); $nay = (ChayGit rev-parse HEAD); if ($dich -eq $nay) { throw 'Đang ở đúng bản trước rồi.' }
    SaoLuu; ChayGit reset --hard -q $dich | Out-Null; $exe = TaiDien; BieuTuong $exe; Set-Content $TRUOC $nay -Encoding Ascii
    $b = @(DocBan 'HEAD')[0].ban; Ket @{ ok = $true; ban = $b; tin = "Đã quay về bản $b." }
  }
  Noi 'Đang hỏi GitHub...'
  ChayGit fetch -q origin main | Out-Null
  $cu = ChayGit rev-parse HEAD; $moi = ChayGit rev-parse origin/main; $dsMoi = @(DocBan 'origin/main'); $banCu = @(DocBan 'HEAD')[0].ban; $banMoi = $dsMoi[0].ban
  $co = @(); foreach ($x in $dsMoi) { if ($x.ban -eq $banCu) { break }; $co += @($x.co) }; if (-not $co.Count) { $co = @('Sửa lỗi nhỏ') }
  if ($cu -eq $moi) { Ket @{ ok = $true; moi = $false; ban = $banCu; tin = "Đang là bản mới nhất ($banCu)." } }
  if ($Viec -eq 'kiem') { Ket @{ ok = $true; moi = $true; ban = $banMoi; co = $co; tin = "Có bản $banMoi." } }
  Noi "Có bản ${banMoi}:"; $co | ForEach-Object { Noi "  - $_" }
  SaoLuu; ChayGit reset --hard -q origin/main | Out-Null
  try { $exe = TaiDien; $l = ChayThu $exe } catch { $l = $_.Exception.Message }
  if ($l) { ChayGit reset --hard -q $cu | Out-Null; throw "$l Đã giữ lại bản $banCu." }
  Set-Content $TRUOC $cu -Encoding Ascii; BieuTuong $exe
  Ket @{ ok = $true; moi = $true; ban = $banMoi; tin = "Đã lên bản $banMoi. Đang mở phần mềm thì đóng lại rồi mở lại." }
} catch { Ket @{ ok = $false; loi = $_.Exception.Message } }
