# Thử trọn vòng cài và cập nhật trên Windows thật, trong thư mục tạm. Chạy trên GitHub mỗi lần sửa.
$ErrorActionPreference = 'Stop'; [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
$ma = Split-Path $PSScriptRoot -Parent; $goc = Join-Path $env:RUNNER_TEMP 'thu on thi'; New-Item -ItemType Directory -Force $goc | Out-Null
$kho = Join-Path $goc 'kho.git'; $sua = Join-Path $goc 'sua'; $nha = Join-Path $goc 'OnThi10'; $may = Join-Path $nha 'phanmem'; $man = Join-Path $goc 'manhinh'
New-Item -ItemType Directory -Force $nha, $man | Out-Null
$env:ONTHI_MANHINH = $man; $env:ONTHI_KHONGHOI = '1'; $script:hong = 0
function G { $c = $ErrorActionPreference; $ErrorActionPreference = 'Continue'; $r = & git @args 2>&1 | ForEach-Object { "$_" }; $m = $LASTEXITCODE; $ErrorActionPreference = $c; if ($m) { throw "git $args : $r" }; $r }
function Dat($ten, $dung) { if ($dung) { Write-Host "  đạt   $ten" } else { Write-Host "  HỎNG  $ten"; $script:hong++ } }
function Chay($viec) { $o = & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $may 'cong-cu\cap-nhat.ps1') -Viec $viec -May; $d = @($o) | Where-Object { $_ -like 'KETQUA:*' } | Select-Object -Last 1; Write-Host "  [$viec] $d"; if (-not $d) { Write-Host ($o -join "`n"); return $null }; return ($d.Substring(7) | ConvertFrom-Json) }
G clone -q --bare $ma $kho | Out-Null; G -C $kho branch -f main (G -C $ma rev-parse HEAD) | Out-Null
G clone -q --branch main $kho $may | Out-Null; G clone -q --branch main $kho $sua | Out-Null; G -C $sua config user.email 'kiem@onthi10.local'; G -C $sua config user.name 'kiem'
$r = Chay 'cai'; Dat 'cài đặt và chạy thử trên Windows' ($r.ok)
Dat 'có biểu tượng Ôn thi vào 10' (Test-Path (Join-Path $man 'Ôn thi vào 10.lnk')); Dat 'có biểu tượng Cập nhật ôn thi' (Test-Path (Join-Path $man 'Cập nhật ôn thi.lnk'))
$r = Chay 'kiem'; Dat 'chưa có gì mới thì báo mới nhất' ($r.ok -and -not $r.moi)
# mở thật như bấm biểu tượng: phải tạo được thư mục dữ liệu và đứng vững
$exe = (Get-ChildItem (Join-Path $nha 'electron') -Recurse -Filter OnThi10.exe | Select-Object -First 1).FullName
$p = Start-Process $exe -ArgumentList "`"$may`"" -PassThru; Start-Sleep 15; Dat 'mở phần mềm bình thường' (-not $p.HasExited); Dat 'tạo thư mục dữ liệu' (Test-Path (Join-Path $nha 'dulieu\sao-luu'))
Add-Type -AssemblyName System.Windows.Forms, System.Drawing; try { $b = [Windows.Forms.Screen]::PrimaryScreen.Bounds; $a = New-Object Drawing.Bitmap $b.Width, $b.Height; [Drawing.Graphics]::FromImage($a).CopyFromScreen(0, 0, 0, 0, $a.Size); $a.Save((Join-Path $goc 'man-hinh.png')) } catch { Write-Host "  không chụp được màn hình: $($_.Exception.Message)" }
Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue; Start-Sleep 2
Set-Content (Join-Path $nha 'dulieu\ho-so.json') '{"v":3,"ses":[],"dau":"giu nguyen"}' -Encoding Ascii
# bản mới tốt
$f = Join-Path $sua 'cap-nhat.json'; $u = New-Object System.Text.UTF8Encoding $false
function Ra($ban, $tin) { $t = [IO.File]::ReadAllText($f, $u); $i = $t.IndexOf('['); [IO.File]::WriteAllText($f, '[{"ban":"' + $ban + '","ngay":"hom nay","co":["' + $tin + '"]},' + $t.Substring($i + 1), $u); G -C $sua commit -qam "ban $ban" | Out-Null; G -C $sua push -q origin main | Out-Null }
Ra '9.1' 'Thêm bài thử'
$r = Chay 'kiem'; Dat 'thấy bản mới kèm ghi chú tiếng Việt' ($r.moi -and $r.ban -eq '9.1' -and @($r.co)[0] -eq 'Thêm bài thử')
$r = Chay 'chay'; Dat 'cập nhật được' ($r.ok -and $r.ban -eq '9.1'); Dat 'hồ sơ giữ nguyên' ((Get-Content (Join-Path $nha 'dulieu\ho-so.json') -Raw) -like '*giu nguyen*'); Dat 'có bản sao lưu trước khi cập nhật' (@(Get-ChildItem (Join-Path $nha 'dulieu\sao-luu') -Filter 'truoc-cap-nhat-*').Count -ge 1)
# bản mới hỏng: phải tự quay lại
Add-Content (Join-Path $sua 'app\may.js') 'const = hong;'; Ra '9.2' 'Bản hỏng'
$r = Chay 'chay'; Dat 'bản hỏng thì từ chối' (-not $r.ok); Dat 'vẫn đứng ở bản 9.1' ((Get-Content (Join-Path $may 'cap-nhat.json') -Raw -Encoding UTF8) -like '*"ban":"9.1"*' -and (Get-Content (Join-Path $may 'cap-nhat.json') -Raw -Encoding UTF8) -notlike '*"9.2"*')
$r = Chay 'lui'; Dat 'quay về được bản trước' ($r.ok -and $r.ban -ne '9.1')
# file cài bấm đúp: thư mục người dùng giả, phần mềm đã tải sẵn
$gia = Join-Path $goc 'nguoi dung'; New-Item -ItemType Directory -Force (Join-Path $gia 'OnThi10') | Out-Null; # lấy từ kho sạch riêng, vì nhánh main của kho thử ở trên đang chứa bản cố ý làm hỏng
$sach = Join-Path $goc 'sach.git'; G clone -q --bare $ma $sach | Out-Null; G -C $sach branch -f main (G -C $ma rev-parse HEAD) 2>$null | Out-Null; G clone -q --branch main $sach (Join-Path $gia 'OnThi10\phanmem') | Out-Null
$cu = $env:USERPROFILE; $env:USERPROFILE = $gia; $o = & cmd.exe /c "`"$(Join-Path $ma 'cai-dat.cmd')`"" ; $kq = $LASTEXITCODE; $env:USERPROFILE = $cu; Write-Host ('  [cai-dat.cmd] ' + (@($o) -join ' | ')); Dat 'file cai-dat.cmd chạy hết' ($kq -eq 0)
# gỡ phần mềm: dữ liệu phải còn, phần còn lại phải sạch
$K = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\OnThi10'; $u2 = Get-ItemProperty $K -ErrorAction SilentlyContinue
Dat 'có tên trong danh sách ứng dụng của Windows' ($u2 -and $u2.DisplayName -eq 'Ôn thi vào 10' -and $u2.UninstallString -like '*go-bo.ps1*')
$o = & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $may 'cong-cu\go-bo.ps1') -Im; $kq = $LASTEXITCODE; Write-Host ('  [go-bo] ' + (@($o) -join ' | '))
Dat 'gỡ xong' ($kq -eq 0); Dat 'xóa hết phần mềm' (-not (Test-Path $may) -and -not (Test-Path (Join-Path $nha 'electron'))); Dat 'dữ liệu học còn nguyên' (Test-Path (Join-Path $nha 'dulieu\ho-so.json'))
Dat 'hết biểu tượng' (-not (Test-Path (Join-Path $man 'Ôn thi vào 10.lnk'))); Dat 'hết tên trong danh sách ứng dụng' (-not (Test-Path $K))
if ($script:hong) { Write-Host "Hỏng $script:hong mục"; exit 1 }; Write-Host 'Mọi bước đều đạt'
