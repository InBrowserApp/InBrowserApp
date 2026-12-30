## Chuyển bản sao lưu trình duyệt thành tệp để nhập

Nếu có bản sao hồ sơ Chrome hoặc Edge cũ, bạn có thể chuyển dấu trang sang trình duyệt khác mà không cần mở hồ sơ đó. Chọn một tệp `Bookmarks` hoặc `Bookmarks.bak`, xem trước rồi tải `bookmarks.html` xuống. Quá trình chuyển đổi diễn ra trên thiết bị.

### Nên chọn tệp nào?

- Hãy thao tác trên bản sao. Trong thư mục hồ sơ Chromium như `Default` hoặc `Profile 1`, tìm tệp `Bookmarks` không có đuôi. Nếu trình duyệt đang chạy, bạn có thể xem đường dẫn hồ sơ tại `chrome://version` hoặc `edge://version`.
- Nếu có tệp `Bookmarks.bak`, tệp này có thể chứa phiên bản cũ hơn. Hãy mở riêng từng tệp để so sánh. Bạn chỉ có thể khôi phục các liên kết còn trong tệp đã chọn.
- Bạn có thể nhập trực tiếp tệp đã xuất ở định dạng HTML. Với danh sách URL hoặc bảng tính, hãy dùng [trình tạo HTML dấu trang](../bookmarks-html-generator/).

### Nhập tệp HTML

Trong trình duyệt đích, mở trình quản lý dấu trang hoặc mục yêu thích. Chọn nhập từ tệp HTML rồi chọn tệp vừa tải xuống. Nhập hai lần có thể tạo mục trùng lặp.

Tệp HTML giữ nguyên cấu trúc thư mục và thứ tự liên kết. Nếu cùng một liên kết có trong hai thư mục, cả hai bản đều được giữ lại. Công cụ chỉ lấy liên kết HTTP và HTTPS, bỏ qua mục sai định dạng, lệnh trình duyệt, tệp cục bộ và liên kết chứa tên người dùng hoặc mật khẩu. Hãy giữ tệp an toàn vì tiêu đề và URL có thể chứa thông tin riêng tư. Để kiểm tra trong bảng tính, hãy dùng [công cụ chuyển dấu trang sang CSV](../bookmarks-to-csv-converter/).
