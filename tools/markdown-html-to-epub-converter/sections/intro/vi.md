## Chuyển bản thảo Markdown hoặc HTML thành sách điện tử

Dán bản thảo Markdown hoặc HTML, hoặc mở tệp `.md`, `.markdown`, `.html` hay `.htm` mã hóa UTF-8. Bạn có thể nhập tên sách, tác giả và ngôn ngữ. Chọn **Chuyển sang EPUB** rồi tải sách xuống. Bản thảo vẫn nằm trên thiết bị của bạn trong suốt quá trình.

## Dùng đề mục và siêu dữ liệu sách

Các đề mục ở cấp cao nhất trong bản thảo đánh dấu nơi bắt đầu mỗi chương. Ví dụ, hai đề mục Markdown bắt đầu bằng `#` tạo thành hai chương, còn các đề mục `##` bên dưới vẫn nằm trong từng chương tương ứng. Phần văn bản trước đề mục chương đầu tiên được giữ lại. EPUB có mục lục để người đọc chuyển thẳng đến từng chương.

Nếu bạn để trống tên sách, công cụ sẽ dùng tiêu đề tài liệu HTML hoặc đề mục đầu tiên. Để đặt ngôn ngữ cho sách, hãy nhập thẻ như `en` hoặc `zh-CN`. Tài liệu HTML cũng có thể khai báo ngôn ngữ qua thuộc tính `lang`.

## EPUB giữ lại những nội dung nào?

Bố cục EPUB tự điều chỉnh theo cỡ chữ và màn hình của người đọc. Công cụ giữ lại định dạng văn bản thông dụng, danh sách, bảng, khối mã, liên kết đến đề mục hiện có và ảnh nhúng được hỗ trợ. EPUB sẽ bỏ qua ảnh chỉ được liên kết từ thiết bị hoặc web, kiểu tùy chỉnh, mã lệnh và nội dung đa phương tiện. Văn bản thay thế của ảnh bị bỏ qua vẫn được giữ nếu có.

Xem thứ tự chương và bố cục bằng [Trình đọc EPUB](/vi/tools/epub-reader/). Trước khi chia sẻ sách, hãy kiểm tra cấu trúc bằng [Trình kiểm tra EPUB](/vi/tools/epub-validator/).
