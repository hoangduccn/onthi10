# Gỡ phần mềm ôn thi. Windows Settings > Apps và trang Bố mẹ đều gọi file này.
# Dữ liệu học trong thư mục dulieu được giữ nguyên. -Im: không hỏi, dùng khi kiểm tra tự động.
param([switch]$Im)
$ErrorActionPreference = 'Stop'
$GOC = Split-Path $PSScriptRoot -Parent; $NHA = Split-Path $GOC -Parent; $TEN = 'Gỡ Ôn thi vào 10'
Add-Type -AssemblyName System.Windows.Forms
function Hoi($t, $nut, $hinh) { if ($Im) { Write-Host $t; return 'OK' }; return [string][Windows.Forms.MessageBox]::Show($t, $TEN, $nut, $hinh) }
try {
  # Chỉ gỡ khi đúng là thư mục do bộ cài tạo ra
  if ((Split-Path $GOC -Leaf) -ne 'phanmem' -or -not (Test-Path (Join-Path $GOC 'cap-nhat.json'))) { throw 'Không nhận ra thư mục cài đặt nên không gỡ gì cả.' }
  if ((Hoi "Gỡ phần mềm khỏi máy này?`n`nDữ liệu học của con vẫn được giữ ở:`n$NHA\dulieu" 'OKCancel' 'Question') -ne 'OK') { exit 0 }
  Set-Location ([IO.Path]::GetTempPath())
  $dien = Join-Path $NHA 'electron'
  Get-Process OnThi10 -ErrorAction SilentlyContinue | Where-Object { $_.Path -and $_.Path.StartsWith($dien, [StringComparison]::OrdinalIgnoreCase) } | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep 2
  $ban = $env:ONTHI_MANHINH; if (-not $ban) { $ban = [Environment]::GetFolderPath('Desktop') }
  foreach ($x in 'Ôn thi vào 10.lnk', 'Cập nhật ôn thi.lnk') { Remove-Item (Join-Path $ban $x) -Force -ErrorAction SilentlyContinue }
  foreach ($x in 'electron', 'tam', 'ban-truoc.txt', 'phanmem') { $p = Join-Path $NHA $x; if (Test-Path $p) { Remove-Item $p -Recurse -Force } }
  Remove-Item 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\OnThi10' -Recurse -Force -ErrorAction SilentlyContinue
  Hoi "Đã gỡ xong. Dữ liệu học vẫn ở:`n$NHA\dulieu`n`nKhông cần nữa thì xóa thư mục đó bằng tay." 'OK' 'Information' | Out-Null
  exit 0
} catch { Hoi "Chưa gỡ xong: $($_.Exception.Message)`n`nĐóng phần mềm rồi thử lại." 'OK' 'Warning' | Out-Null; exit 1 }
