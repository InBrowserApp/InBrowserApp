## Cách xóa thẻ HTML

Dán mã nguồn HTML từ CMS, mẫu email hoặc trang web, hoặc mở tệp UTF-8 `.html` hay `.htm` trên máy. Văn bản thuần cập nhật khi bạn chỉnh sửa. Sao chép vào ghi chú hoặc biểu mẫu, hoặc tải tệp TXT UTF-8. Nếu đã sao chép phần có định dạng từ trang web, hãy dùng [công cụ làm sạch văn bản có định dạng](/vi/tools/rich-text-cleaner/).

Công cụ xóa thẻ và giải mã tham chiếu ký tự. Ví dụ, `<p>A &amp; <strong>B</strong></p>` trở thành **A & B**. Các đoạn được tách riêng, `<br>` bắt đầu dòng mới và danh sách giữ dấu đầu dòng hoặc số. Tab phân cách các ô trong bảng đơn giản. Khối `<pre>` giữ dấu cách và xuống dòng.

## Cách giữ địa chỉ liên kết

Theo mặc định, `<a href="/map">Map</a>` trở thành **Map**. Bật **Bao gồm URL liên kết** để được `Map (/map)`. Địa chỉ tương đối vẫn là tương đối. Ảnh đóng góp văn bản thay thế nếu có. Để giữ tiêu đề và nhấn mạnh dưới dạng định dạng, dùng [công cụ chuyển HTML sang Markdown](/vi/tools/html-to-markdown-converter/).

## Vì sao văn bản có thể khác trang web?

Trình duyệt phân tích nguồn trên máy mà không kết xuất trang, chạy tập lệnh hoặc yêu cầu tài nguyên liên kết. Công cụ bỏ qua tập lệnh, kiểu, siêu dữ liệu tài liệu và phần tử có thuộc tính `hidden`. Các quy tắc CSS không được đánh giá, nên văn bản bị ẩn bằng biểu định kiểu có thể xuất hiện. Nội dung do JavaScript tải sau có thể bị thiếu. Hãy coi kết quả là văn bản thuần vì ví dụ đã mã hóa như `&lt;b&gt;` trở thành `<b>` theo nghĩa đen.
