## Cách chuyển PDF sang Markdown

Mở PDF có văn bản chọn được. Công cụ đọc các trang trên thiết bị và hiển thị mã nguồn Markdown. Kiểm tra tiêu đề và danh sách, rồi sao chép kết quả vào ghi chú hoặc tải tệp `.md` UTF-8. Bạn có thể kiểm tra định dạng trong [trình xem trước Markdown](../markdown-previewer/).

## Giữ tham chiếu trang trong ghi chú

Bật số trang để chèn chú thích như `<!-- page: 3 -->` trước mỗi trang. Chúng giúp tìm câu trích dẫn trong tài liệu gốc và được ẩn trong hầu hết bản Markdown đã hiển thị. Tắt tùy chọn để có ghi chú liên tục. Thay đổi này áp dụng cho bản xem trước, văn bản sao chép và tệp tải xuống.

## PDF nào phù hợp nhất?

Báo cáo, tài liệu phát tay và bài viết một cột có lớp văn bản cho kết quả tốt nhất. Công cụ ước đoán tiêu đề từ cỡ chữ, nối các dòng bị ngắt và nhận diện danh sách dấu đầu dòng hoặc đánh số đơn giản. Dấu câu Markdown trong nguồn được thoát để dấu ngoặc và dấu sao được giữ nguyên, dễ đọc.

Các cột có thể xen lẫn, ô bảng có thể dính vào nhau và đầu trang hoặc chân trang có thể lặp lại. Hãy đối chiếu với bản gốc. Để có hàng và cột chỉnh sửa được, hãy thử [trích xuất bảng PDF](../extract-pdf-tables/). Hình ảnh, biểu đồ, tệp nhúng và kiểu trình bày không được đưa vào.

## Nếu thiếu một trang thì sao?

Bản quét có thể chỉ chứa ảnh. Các trang không có văn bản nội dung trích xuất được sẽ được đánh dấu. Trước tiên hãy dùng [PDF OCR](../pdf-ocr/) để thêm lớp có thể tìm kiếm, rồi mở PDF kết quả tại đây. Để lấy văn bản thuần không có cú pháp Markdown, hãy dùng [công cụ trích xuất văn bản PDF](../pdf-text-extractor/).
