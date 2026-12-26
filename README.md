# Ôn thi vào 10

Phần mềm ôn thi chạy trên máy Windows của con. Học không cần mạng. Nhật ký và tiến độ nằm trên máy, không đưa lên GitHub.

## Cài lần đầu

Chạy file `cai-dat.cmd` trên máy con học. File này cài Git nếu thiếu, tải phần mềm về `OnThi10` trong thư mục người dùng, chạy thử rồi tạo hai biểu tượng ngoài màn hình nền: **Ôn thi vào 10** và **Cập nhật ôn thi**.

## Cập nhật

1. Vào Pull requests trên GitHub, đợi dấu xanh rồi bấm **Merge**.
2. Trên máy con, chạy biểu tượng **Cập nhật ôn thi**, hoặc vào Bố mẹ, Cập nhật.

Trước khi cập nhật, phần mềm sao lưu hồ sơ. Tải xong thì chạy thử bản mới, thấy lỗi thì giữ bản đang dùng. Muốn quay lại bản cũ thì vào Bố mẹ, Cập nhật, Quay về bản trước.

## Thư mục

| Thư mục | Có gì |
|---|---|
| `bai/` | Câu hỏi, bài đọc, đề thi thử, hình, lời của rubik, cách làm từng dạng |
| `app/` | Màn hình và phần chấm, xếp bài |
| `vo/` | Cửa sổ Windows, lưu dữ liệu |
| `cong-cu/` | Cài đặt, cập nhật |
| `kiem/` | Tự soát: tính lại đáp số Toán, đo lại hình, soát kho bài và mọi dạng tự đổi câu, chạy giả một tháng, đo độ lặp (`node kiem/lap.js 20`) |

Thêm bài: thêm dòng vào file trong `bai/`, hoặc thêm file mới rồi khai báo trong `app/index.html`. Mỗi lần đổi thì thêm một mục lên đầu `cap-nhat.json` để trang Cập nhật hiện đúng.

Soát trên máy có Node: `npm run kiem`. Thư viện mã nguồn mở đang dùng ghi trong `GIAY-PHEP-THU-VIEN.txt`.
