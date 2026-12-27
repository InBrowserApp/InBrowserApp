## Mở tệp BibTeX trong Excel hoặc Google Sheets

Xuất thư viện từ Zotero hoặc JabRef thành tệp `.bib` UTF-8, hoặc dùng thư mục tài liệu của dự án LaTeX. Thả tệp vào đây, kiểm tra bản xem trước và tải CSV. Khi nhập, hãy dùng dấu phẩy làm dấu phân cách. Đặt các cột mã định danh thành văn bản để giữ số không ở đầu.

Mỗi mục trở thành một hàng theo thứ tự ban đầu. Các khóa trích dẫn trùng nhau vẫn nằm ở các hàng riêng. Công cụ chạy trong trình duyệt và nhận tệp tối đa 10 MiB cùng bảng tối đa một triệu ô.

## Các trường BibTeX được xử lý như thế nào?

Với mục bắt đầu bằng `@article{parks2024,`, hai cột đầu là `citation_key` có giá trị `parks2024` và `entry_type` có giá trị `article`. Tên trường trở thành tiêu đề cột viết thường. Trường như `author = {Lee, Kim and Costa, Ana}` trở thành một ô chứa **Lee, Kim and Costa, Ana**. Các trường bị thiếu được để trống.

Dấu ngoặc nhọn hoặc dấu ngoặc kép bên ngoài giá trị đơn giản được loại bỏ. Ngoặc nhọn bên trong, lệnh LaTeX, tên macro và biểu thức nối bằng `#` được giữ dưới dạng văn bản. Công cụ bỏ qua chú thích, định nghĩa `@string` và khối `@preamble`. Công cụ không mở rộng macro hay kế thừa trường từ mục khác. Dấu nháy đơn ở đầu bảo vệ văn bản có thể bị bảng tính xem là công thức.

## Sàng lọc tài liệu cho bài tổng quan

Lọc theo năm hoặc từ khóa, thêm cột quyết định sàng lọc và dùng [Công cụ xóa trùng CSV](../csv-duplicate-remover/) để kiểm tra DOI trùng lặp. Kiểm tra ghi chú và đường dẫn tệp đính kèm trước khi chia sẻ. Giữ thư mục tài liệu gốc để trích dẫn.

Với tệp RIS đã xuất, hãy dùng [Công cụ chuyển RIS sang CSV](../ris-to-csv-converter/). Để tạo danh sách tài liệu tham khảo có định dạng, hãy dùng [Công cụ chuyển đổi thư mục tài liệu](../bibliography-converter/).
