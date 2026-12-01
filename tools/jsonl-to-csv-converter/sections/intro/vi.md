## Chuyển JSON Lines sang CSV

Dán dữ liệu JSON Lines (JSONL hoặc NDJSON) hoặc mở một tệp UTF-8 từ thiết bị. Mỗi dòng cần chứa một đối tượng JSON. Chọn dấu phân cách, bấm **Chuyển sang CSV**, rồi sao chép hoặc tải kết quả để dùng trong Excel, Google Sheets hay công cụ dữ liệu khác. Quá trình chuyển đổi diễn ra ngay trong trình duyệt.

## Cách bản ghi trở thành hàng CSV

Mỗi đối tượng tạo thành một hàng. Tên trường từ tất cả bản ghi được dùng làm tiêu đề cột theo thứ tự xuất hiện lần đầu, nên trường chỉ có ở những dòng sau vẫn có cột riêng. Trường bị thiếu hoặc có giá trị JSON `null` tạo ô trống. Công cụ bỏ qua các dòng trống. Đối tượng và mảng lồng nhau được giữ dưới dạng JSON trong một ô để có thể đọc lại dưới dạng dữ liệu có cấu trúc.

Ví dụ, bản ghi đầu có trường `id` và `status`, còn bản ghi thứ hai có `id` và `tags`. Kết quả có ba cột `id`, `status` và `tags`. Ô `tags` ở hàng đầu để trống. Ở hàng thứ hai, ô `status` để trống còn ô `tags` có thể chứa cả mảng `["beta","mobile"]`.

## Mở CSV trong bảng tính

Dùng dấu phẩy cho CSV chuẩn, dấu chấm phẩy nếu cài đặt nhập dữ liệu yêu cầu, hoặc chọn Tab để xuất dữ liệu phân cách bằng tab (TSV). Khi mở dữ liệu từ nguồn chưa tin cậy trong bảng tính, nên bật tùy chọn ngăn thực thi công thức. Tùy chọn này thêm dấu nháy đơn ở đầu các ô văn bản và tiêu đề có thể bị hiểu là công thức. Tắt tùy chọn nếu hệ thống nhận dữ liệu cần giữ nguyên văn bản gốc.
