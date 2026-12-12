## Cách ẩn các trường trong JSON

Dán một đối tượng hoặc mảng JSON, hoặc mở tệp UTF-8. Chọn **Tìm trường** để xem tên trường và số lần xuất hiện. Các tên phổ biến như `email`, `password` và `access_token` được chọn sẵn. Tìm trong danh sách và chọn thêm các trường bạn muốn ẩn. Tìm kiếm chỉ lọc danh sách. Lựa chọn của bạn vẫn áp dụng cho toàn bộ tài liệu.

Xem lại **JSON đã ẩn thông tin** trước khi sao chép hoặc tải xuống. **Sửa bản gốc** đưa bạn trở lại đầu vào. Quá trình xử lý diễn ra trên thiết bị trong trình duyệt.

## Điều gì xảy ra với đối tượng và mảng lồng nhau?

Chọn `email` sẽ thay thế mọi giá trị có đúng tên đó, kể cả trong mảng. Ví dụ, `{"user":{"email":"ada@example.com","id":42}}` trở thành `{"user":{"email":"[REDACTED]","id":42}}`. Tên `Email` là một lựa chọn riêng. Nếu một tên xuất hiện hai lần trong cùng đối tượng, cả hai giá trị đều được thay thế.

Chọn `user` trong cùng ví dụ sẽ cho `{"user":"[REDACTED]"}`. Toàn bộ đối tượng được thay bằng một chuỗi, nên các trường đã chọn bên trong không làm tăng số lần thay thế. Quy tắc tương tự áp dụng cho mảng. Giá trị không được chọn giữ nguyên cách viết ban đầu, kể cả mã định danh số lớn.

## Cần kiểm tra gì trước khi chia sẻ JSON?

Gợi ý dựa trên tên trường. Thông tin riêng tư vẫn có thể xuất hiện trong khóa, URL, tin nhắn hoặc chuỗi chứa thêm JSON. Hãy đọc kết quả và kiểm tra các trường ứng dụng của bạn sử dụng. Giá trị thay thế đổi kiểu của số, đối tượng hoặc mảng thành chuỗi. Dùng bản đã ẩn làm ví dụ và giữ bản gốc cho các ứng dụng yêu cầu kiểu dữ liệu ban đầu.
