## Dùng SVG làm nền CSS

Dán phần tử `<svg>`, chọn `background-image` rồi sao chép khai báo vào quy tắc CSS. Công cụ sẽ thêm namespace SVG nếu phần tử gốc chưa có. Bản xem trước hiển thị ảnh nguồn trước khi trang áp dụng kích thước hoặc mặt nạ.

Hãy thử biểu tượng mẫu trên một nút. Đặt `background-repeat: no-repeat;`, `background-position: center;` và `background-size: 24px 24px;` để hiển thị một biểu tượng ở giữa. Giữ `viewBox` của SVG để ảnh co giãn như mong muốn.

## Tại sao URL dữ liệu chứa %23?

URL dữ liệu nhúng hình ảnh vào bảng định kiểu. Phần sau `data:image/svg+xml,` là UTF-8 được mã hóa phần trăm. Ký tự `#` đánh dấu đầu một đoạn URL, nên màu như `#2563eb` trở thành `%232563eb`. Dấu ngoặc kép và ký tự xuống dòng cũng được mã hóa. Chọn URL dữ liệu khi chỉ cần URL, không cần thuộc tính CSS hay lớp bọc `url()`.

## Đổi màu biểu tượng bằng mặt nạ

SVG tải làm nền là một hình ảnh riêng và không kế thừa màu chữ xung quanh. Với biểu tượng một màu, sao chép `mask-image` vào phần tử có chiều rộng và chiều cao. Thêm `background-color: currentColor;`, `mask-size: contain;` và `mask-repeat: no-repeat;`. Vùng đục hiển thị màu của phần tử, còn vùng trong suốt che màu đó.

Biểu tượng nhỏ, tự chứa hoạt động tốt nhất. Phông chữ bên ngoài và hình ảnh liên kết có thể không khả dụng ở chế độ hình ảnh. Mã hóa không xóa tập lệnh hay làm cho SVG không đáng tin cậy an toàn để chèn vào HTML. Dùng [công cụ tối ưu SVG](/vi/tools/svg-optimizer/) để giảm kích thước nguồn hoặc [công cụ chuyển tệp sang data URI](/vi/tools/file-to-data-uri-converter/) để tạo URL tệp Base64.
