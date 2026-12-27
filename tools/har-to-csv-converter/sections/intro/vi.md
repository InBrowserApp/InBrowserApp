## Mở tệp HAR trong Excel hoặc Google Sheets

Mở bảng Mạng trong công cụ dành cho nhà phát triển của trình duyệt. Tải lại trang hoặc lặp lại thao tác cần đo, sau đó xuất bản ghi thành tệp HAR. Hãy dùng tùy chọn xuất đã loại bỏ dữ liệu nhạy cảm nếu có. Thả tệp vào đây, kiểm tra bản xem trước và tải CSV UTF-8. Chọn dấu phẩy làm dấu phân cách khi nhập vào bảng tính.

HAR (HTTP Archive) lưu các yêu cầu mạng dưới dạng JSON lồng nhau. Mỗi mục trong `log.entries` trở thành một dòng CSV theo thứ tự ban đầu. Các yêu cầu lặp lại và chuyển hướng được giữ riêng. Giới hạn là 20 MiB và 20000 yêu cầu.

## Tìm yêu cầu chậm hoặc có dung lượng lớn

Sắp xếp `duration_ms` theo thứ tự giảm dần để tìm các yêu cầu chậm nhất. Để so sánh lưu lượng, hãy cộng các giá trị `transfer_bytes` đã ghi nhận theo từng `host`. Ví dụ, nếu một yêu cầu mất 850 ms và `wait_ms` là 700, phần lớn thời gian được dùng để chờ phản hồi bắt đầu.

- **Thời gian**. Các cột giai đoạn dùng đơn vị mili giây. Thời gian TLS trong `ssl_ms` đã nằm trong `connect_ms`, nên cộng cả hai sẽ tính trùng. Các yêu cầu có thể chồng lấp, vì vậy cộng thời lượng có thể làm thời gian tải trang cao hơn thực tế.
- **Dung lượng**. `body_bytes` đo nội dung phản hồi được ghi lại và `content_bytes` là dung lượng sau giải mã. `transfer_bytes` có sẵn khi trình duyệt ghi `_transferSize`. Các phép đo thiếu và giá trị giữ chỗ âm được để trống. Giá trị không vẫn là không.
- **Trạng thái**. Trạng thái 0 nghĩa là không ghi được trạng thái phản hồi HTTP. Dùng [Trình phân tích mạng HAR](../har-analyzer/) để kiểm tra yêu cầu trên biểu đồ thác nước.

## Nội dung CSV lược bỏ

Tệp xuất bỏ qua tiêu đề, cookie, nội dung yêu cầu và phản hồi, thông tin xác thực URL, chuỗi truy vấn và phân đoạn. Máy chủ và đường dẫn chỉ được điền cho URL HTTP và HTTPS hợp lệ. Đường dẫn vẫn có thể chứa tên hoặc ID tài khoản. Hãy kiểm tra CSV trước khi chia sẻ. Dấu nháy đơn ở đầu bảo vệ văn bản có thể bị phần mềm bảng tính hiểu là công thức.

Để chia sẻ bản ghi ở định dạng HAR, hãy dùng [Công cụ làm sạch tệp HAR](../har-sanitizer/). Để so sánh hai lượt tải trang, hãy dùng [So sánh tệp HAR](../har-compare/).
