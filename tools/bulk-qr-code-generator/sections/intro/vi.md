## Tạo mã QR từ danh sách hoặc bảng tính

Dán mỗi liên kết, số vé hoặc mã tài sản trên một dòng. Để đặt tên tệp, hãy sao chép cùng lúc hai cột trong Excel hoặc Google Sheets. Cột đầu chứa tên tệp, cột thứ hai chứa nội dung sẽ hiển thị khi quét mã. Bỏ qua hàng tiêu đề khi sao chép. Ký tự tab giữa hai ô phân tách tên tệp và giá trị cần mã hóa.

Ví dụ, nếu hàng đầu tiên chứa `Desk 7` và `https://example.org/7`, tệp PNG đầu tiên sẽ có tên `001-Desk 7.png`. Khi quét mã, bạn chỉ nhận được URL. Nếu bạn chỉ dán một cột giá trị, công cụ sẽ đặt tên tệp theo số thứ tự, chẳng hạn như `001.png`. Số thứ tự giúp phân biệt các tệp trùng tên. Công cụ bỏ qua các dòng trống và thay thế những ký tự không an toàn trong tên tệp.

## Nên chọn PNG hay SVG?

Ảnh PNG có kích thước 768 × 768 pixel, phù hợp để chèn vào tài liệu và trang trình chiếu. Chọn SVG nếu bạn muốn thay đổi kích thước mã khi in mà vẫn giữ được độ sắc nét. Hãy giữ phần viền trắng quanh mỗi mã. Để in nhiều mã kèm chú thích trên cùng một trang, hãy dùng công cụ [Tạo nhãn mã vạch và mã QR hàng loạt](/vi/tools/bulk-barcode-label-generator/).

## Kiểm tra mã trước khi chia sẻ

Đây là các mã QR tĩnh. Trình duyệt mã hóa trực tiếp văn bản bạn nhập mà không mở liên kết hay tạo liên kết chuyển hướng. Nếu muốn thay đổi địa chỉ đã mã hóa, bạn cần tạo ảnh mới. Bất kỳ ai có ảnh đều có thể đọc được nội dung.

Để hạn chế lượng bộ nhớ sử dụng, mỗi lần bạn có thể tạo mã cho tối đa 500 dòng. Mỗi giá trị phải nằm trên một dòng và không chứa ký tự tab. Với mức sửa lỗi M, mỗi mã chứa được tối đa 2.331 byte. Mỗi ký tự ngoài bảng mã ASCII có thể chiếm nhiều byte UTF-8. Nội dung càng ngắn thì các ô trong mã QR càng thưa. Trước khi in cả loạt, hãy dùng [Trình đọc mã QR](/vi/tools/qr-code-reader/) để quét thử một vài ảnh ở kích thước dự định in.
