## Cách chuyển bản đồ độ cao thành bản đồ pháp tuyến

Chọn ảnh tĩnh PNG, JPEG hoặc WebP hay tải ví dụ gạch nổi. Tốt nhất nên dùng bản đồ độ cao thang xám với vùng cao sáng hơn. Nếu rãnh trông như gờ nổi khi kết xuất, hãy đảo độ cao. Chỉnh cường độ rồi xem ở kích thước thực trước khi tải PNG.

Bản đồ pháp tuyến thay đổi cách ánh sáng tác động lên bề mặt mà không thêm hình học. Mạch vữa trên tường gạch có thể trông lõm xuống nhưng đường viền tường vẫn giữ nguyên. Với ảnh màu, độ sáng được hiểu là độ cao. Chi tiết sơn, bóng đổ và phản xạ có thể tạo ra chỗ lồi lõm ngoài ý muốn.

## Chọn OpenGL hay DirectX?

Chọn **OpenGL (+Y)** nếu chiều dương của kênh xanh lá hướng lên như trong Godot, hoặc **DirectX (−Y)** cho chiều ngược lại. Nếu ánh sáng bị đảo theo chiều dọc, hãy đổi định dạng hoặc đảo kênh xanh lá khi nhập. Chỉ thực hiện một trong hai cách. Nhập PNG dưới dạng bản đồ pháp tuyến hoặc dữ liệu phi màu để trình kết xuất đọc các kênh như dữ liệu hướng.

## Màu sắc và cách xử lý mép ảnh

Bộ lọc Sobel đo độ dốc trong vùng 3 × 3 điểm ảnh. Cường độ điều chỉnh độ dốc trước khi chuẩn hóa vectơ. Các kênh đỏ, xanh lá và xanh dương mã hóa X, Y và Z trong không gian tiếp tuyến. Vùng phẳng có màu xanh tím với giá trị RGB `128, 128, 255`. Trình duyệt đọc 8 bit mỗi kênh, xử lý phần trong suốt như khi đặt trên nền đen rồi xuất PNG không trong suốt ở kích thước gốc.

Nếu họa tiết vốn đã lặp liền mạch, hãy nối các mép để lấy mẫu từ phía đối diện. Khi tắt, bộ lọc lặp lại điểm ảnh gần nhất ở mép. Bạn có thể chỉnh [độ sáng và độ tương phản](../image-brightness-contrast/) trước hoặc kiểm tra kết cấu GPU bằng [trình xem DDS và KTX2](../dds-ktx2-viewer/).
