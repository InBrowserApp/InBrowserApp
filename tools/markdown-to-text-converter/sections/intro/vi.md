## Cách chuyển Markdown sang văn bản thuần túy

Dán ghi chú Markdown hoặc chọn **Mở tệp** để đọc tệp `.md` trên thiết bị. Văn bản thuần túy cập nhật ngay khi bạn chỉnh sửa Markdown. Chọn **Sao chép** để dán kết quả vào email, biểu mẫu hoặc ứng dụng chuyển văn bản thành giọng nói. Chọn **Tải TXT** để lưu cùng nội dung đó dưới dạng tệp văn bản mã hóa UTF-8. Quá trình chuyển đổi diễn ra trong trình duyệt và không làm thay đổi tệp gốc.

Chọn **Thử ví dụ** để xem kết quả. Tiêu đề `# Kế hoạch đi chơi` trở thành `Kế hoạch đi chơi` trên một dòng riêng, còn `vào **thứ Sáu**` trở thành `vào thứ Sáu`. Trong danh sách việc cần làm, `- [x] Đặt vé` trở thành `☑ Đặt vé`. Các mục chưa đánh dấu bắt đầu bằng `☐`.

## Cách giữ lại địa chỉ liên kết

Theo mặc định, `[bảo tàng](https://example.org/map)` chỉ còn `bảo tàng`. Bật **Giữ cả URL** để nhận kết quả `bảo tàng (https://example.org/map)`. Tùy chọn này cũng áp dụng cho liên kết tham chiếu có địa chỉ được khai báo ở nơi khác trong tài liệu. Nếu nội dung liên kết chính là URL thì địa chỉ chỉ xuất hiện một lần. Với hình ảnh, công cụ chỉ lấy phần văn bản thay thế. Công cụ không tải hình ảnh hay mở liên kết.

## Danh sách, bảng và mã được xử lý như thế nào?

Các đoạn văn vẫn tách biệt. Dấu `>` ở đầu đoạn trích dẫn được loại bỏ. Danh sách vẫn giữ dấu đầu dòng hoặc số thứ tự, còn các mục con được thụt vào. Mỗi hàng trong bảng Markdown nằm trên một dòng riêng, các ô cách nhau bằng ký tự tab. Bạn có thể dán kết quả vào bảng tính.

Công cụ bỏ dấu nháy ngược và các ký hiệu đánh dấu đầu, cuối khối mã nhưng giữ nguyên nội dung mã. Ví dụ, `**thứ Sáu**` trong khối mã vẫn giữ các dấu sao. Để kiểm tra định dạng gốc, hãy dùng [Trình xem trước Markdown](/vi/tools/markdown-previewer/). Để tạo tài liệu có thể chỉnh sửa với tiêu đề được định dạng và liên kết có thể nhấp, hãy dùng [Trình chuyển đổi Markdown sang Word](/vi/tools/markdown-to-word-converter/).
