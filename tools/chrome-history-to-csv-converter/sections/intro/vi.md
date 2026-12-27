## Xuất lịch sử Chrome sang CSV như thế nào?

Trong Google Takeout, chọn Chrome và bao gồm lịch sử. Tải và giải nén kho lưu trữ, sau đó chọn tệp JSON lịch sử trong thư mục Chrome. Tệp thường tên `History.json`, nhưng công cụ tìm mảng `Browser History` nên tên có thể khác. Công cụ không đọc ZIP, cơ sở dữ liệu hồ sơ Chrome hoặc bản xuất Google Hoạt động của tôi.

Kiểm tra bản xem trước và tải CSV. Mỗi lượt truy cập tạo một dòng theo thứ tự gốc; lượt lặp lại vẫn riêng biệt. Trong Excel hoặc bảng tính khác, nhóm theo `hostname` để đếm hoặc sắp xếp theo `visited_utc` để dựng trình tự thời gian. Lượt truy cập không đo thời gian ở lại trang.

## Các cột có nghĩa gì?

- `visited_utc` chuyển `time_usec` từ số micro giây kể từ mốc Unix. Ví dụ `1704067200123456` thành `2024-01-01T00:00:00.123456Z`. Nhập cả hai cột dưới dạng văn bản để giữ mọi chữ số trong Excel.
- `hostname` giữ tên miền phụ. Với `https://docs.example.org/guide`, giá trị là `docs.example.org`. Địa chỉ không nhận diện được máy chủ để ô trống và không tính vào số máy chủ duy nhất.
- `title` và `url` xác định trang. `page_transition` mô tả cách Chrome ghi nhận lượt truy cập, như `LINK` hoặc `TYPED`. Tiêu đề và chuyển tiếp bị thiếu được để trống.

## Lịch sử duyệt web có riêng tư không?

Quá trình xử lý chạy cục bộ, không tải trang hoặc biểu tượng trang và bỏ qua ID máy khách. CSV UTF-8 dùng dấu phẩy và thêm dấu nháy đơn trước văn bản có thể giống công thức. Hãy xem lại URL đầy đủ và tiêu đề trước khi chia sẻ vì chúng có thể chứa từ tìm kiếm, liên kết tài liệu riêng tư hoặc thông tin tài khoản.

Với mục yêu thích đã lưu, dùng [dấu trang sang CSV](/vi/tools/bookmarks-to-csv-converter/). Để lọc các dòng trước khi chia sẻ, mở kết quả trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/).
