## Xuất tin nhắn Android sang bảng tính

Chọn **XML tin nhắn** do SMS Backup & Restore của SyncTech tạo. Nếu bản sao lưu là ZIP, hãy giải nén XML trước. Nhật ký cuộc gọi, cơ sở dữ liệu điện thoại và ảnh chụp màn hình dùng định dạng khác. Công cụ đọc XML UTF-8 trên máy tối đa 64 MiB và 100.000 tin nhắn.

Kiểm tra bản xem trước, tải CSV và nhập bằng UTF-8 với dấu phẩy phân cách. Đặt cột số điện thoại và dấu thời gian thành **văn bản** để giữ số 0 đầu, dấu cộng và số dài. Bạn cũng có thể mở trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/).

## Mỗi dòng chứa gì?

Công cụ tuân theo [định nghĩa trường XML của SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Mỗi SMS hoặc MMS tạo một dòng theo thứ tự tệp. Tin nhắn trùng được giữ lại.

- `date_ms` là dấu thời gian gốc tính bằng mili giây. Ví dụ `1704067200000` trở thành `2024-01-01T00:00:00.000Z` trong `date_utc`.
- `kind` phân biệt SMS và MMS. `box` dùng mã hộp thư Android: 1 là nhận, 2 là gửi, 3 là bản nháp. `read` dùng 1 cho đã đọc và 0 cho chưa đọc.
- `address` và `contact_name` lấy từ bản sao lưu. Tên có thể bị thiếu. Với MMS nhóm, dùng các cột người gửi và người nhận riêng. Tên liên hệ có thể không khớp địa chỉ theo vị trí.

## Vì sao MMS có thể không có văn bản?

Công cụ nối các phần văn bản thuần bằng xuống dòng. MMS chỉ có ảnh vẫn có một dòng với nội dung trống. Dữ liệu phương tiện và trình bày không được xuất. Với bản sao lưu lớn, hãy tạo bản nhỏ hơn không có phương tiện hoặc chọn ít cuộc hội thoại hơn.

Xử lý diễn ra trong trình duyệt này. Dấu nháy đơn bảo vệ được thêm vào các ô có thể bị hiểu là công thức bảng tính. Giữ XML gốc để khôi phục và bảo vệ CSV tải xuống như các tin nhắn gốc.
