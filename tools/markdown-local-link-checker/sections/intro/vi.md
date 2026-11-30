## Cách kiểm tra liên kết Markdown trong một thư mục

Chọn thư mục kho mã hoặc thư mục tài liệu chứa các tệp Markdown và tài nguyên mà chúng liên kết tới. Công cụ kiểm tra liên kết và hình ảnh trong Markdown, kể cả liên kết kiểu tham chiếu và liên kết đến tiêu đề trong cùng tệp. Mở tệp nguồn được ghi bên cạnh từng vấn đề để tìm và sửa liên kết. Công cụ đọc các tệp đã chọn ngay trong trình duyệt.

## Cách hoạt động của đường dẫn tương đối và liên kết tiêu đề

Một liên kết như `../images/logo.png` được xác định dựa trên vị trí của tệp Markdown chứa liên kết đó. Đường dẫn bắt đầu bằng / được tính từ thư mục đã chọn, theo quy tắc liên kết trong kho mã GitHub. Nếu đích là tệp Markdown, công cụ kiểm tra mã neo tiêu đề kiểu GitHub, kể cả hậu tố của các tiêu đề trùng nhau. URL bên ngoài được bỏ qua. Với tệp không phải Markdown, công cụ kiểm tra xem tệp có tồn tại hay không.

## Cách sửa liên kết Markdown bị hỏng

Kiểm tra cách viết và chữ hoa, chữ thường trong tên tệp và thư mục. Dùng `%20` cho khoảng trắng trong đích liên kết. Nếu không tìm thấy tiêu đề, hãy đối chiếu phần sau `#` với tiêu đề trong tệp Markdown đích. Nếu liên kết trỏ ra ngoài thư mục đã chọn, hãy chọn thư mục gốc của dự án có chứa đích đó rồi kiểm tra lại.
