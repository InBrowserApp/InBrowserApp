## Cách xuất các thay đổi được theo dõi từ Word sang Excel

Chọn tệp Word `.docx` vẫn còn lưu các bản sửa đổi. Tìm tên người duyệt, một cụm từ hoặc loại thay đổi. Nút **Sao chép danh sách** sao chép các chỉnh sửa phù hợp dưới dạng văn bản thuần túy. Nút **Tải CSV xuống** lưu toàn bộ kết quả, kể cả những hàng chưa hiển thị. Mở tệp CSV trong Excel để sắp xếp theo tác giả hoặc ngày. Tài liệu gốc vẫn nằm trên thiết bị của bạn và không bị chỉnh sửa.

Ví dụ, người duyệt đổi thời hạn trong hợp đồng từ **30 ngày** thành **45 ngày**. Word có thể ghi lại hai thao tác riêng biệt là xóa “30 ngày” và chèn “45 ngày”. Tìm từ **ngày** để xem cả hai mục cùng lúc. Khi di chuyển văn bản, Word cũng có thể ghi một mục ở vị trí cũ và một mục ở vị trí mới.

## Cách đọc danh sách sửa đổi

Mỗi hàng tương ứng với một phần văn bản có thay đổi được theo dõi. Word có thể chia một lần chỉnh sửa thành nhiều phần. Tên tác giả và ngày hiển thị theo dữ liệu lưu trong tệp và có thể để trống. Cột phần tài liệu cho biết tên tệp bên trong, chẳng hạn như `word/document.xml`. Số thứ tự đoạn văn bắt đầu từ 1 trong mỗi phần, tính cả đoạn trống và đoạn trong ô bảng. Số này độc lập với số trang và số thứ tự trong danh sách.

Công cụ đọc văn bản trong nội dung chính, đầu trang, chân trang, chú thích cuối trang và chú thích cuối tài liệu. Kết quả không bao gồm thay đổi định dạng, thay đổi cấu trúc như xóa một hàng trong bảng hay nhận xét của người duyệt. Danh sách trống không có nghĩa là tài liệu không còn bản sửa đổi nào. Để đọc phản hồi bằng văn bản, hãy dùng [công cụ trích xuất nhận xét trong Word](/vi/tools/word-comment-extractor/).

## Có thể khôi phục thay đổi đã chấp nhận không?

Sau khi bạn chấp nhận hoặc từ chối một thay đổi rồi lưu tài liệu, Word thường xóa bản ghi tương ứng. Nếu còn cả hai bản nháp, hãy [so sánh tài liệu Word](/vi/tools/compare-word-documents/) để xem câu chữ khác nhau ở đâu. Để chuẩn bị một bản sao riêng trước khi chia sẻ, hãy xem các tùy chọn trong [công cụ làm sạch tài liệu Word](/vi/tools/word-document-cleaner/).

Để ứng dụng bảng tính không tự chạy công thức, công cụ có thể thêm dấu nháy đơn vào đầu một số trường CSV. Tệp xuất ra có thể chứa văn bản đã xóa và tên người duyệt. Hãy kiểm tra trước khi chia sẻ.
