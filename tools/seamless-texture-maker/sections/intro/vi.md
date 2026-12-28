## Cách tạo họa tiết liền mạch từ ảnh

Chọn ảnh chụp gần đá, cát, cỏ hoặc giấy có ánh sáng đồng đều. Chuyển giữa **Ảnh gốc** và **Lát ô** để so sánh hình lặp 3 × 3 trước và sau khi hòa trộn. Quan sát các đường nối nơi bốn góc gặp nhau. Dùng **Một ô** để kiểm tra ảnh sẽ tải xuống.

Bắt đầu với phần chồng 20%. Tăng nếu đường thẳng vẫn nổi bật. Giảm nếu chi tiết trông như bị lặp đôi. Công cụ hòa trộn các cạnh đối diện theo cả chiều ngang và chiều dọc, bao gồm cả vùng trong suốt. Công cụ không thể căn các hàng gạch, xóa bóng đậm hay che vật thể nổi bật lặp lại trong mỗi ô. Hãy [cắt ảnh](../image-cropper/) trước để loại bỏ những yếu tố này.

## Vì sao PNG nhỏ hơn ảnh của tôi?

Phần chồng sử dụng một phần ảnh hai lần. Với ảnh **1000 × 600 px** ở mức 20%, cạnh trái và phải dùng chung dải 200 px, còn cạnh trên và dưới dùng chung 120 px. Ô tạo ra có kích thước **800 × 480 px**. Mỗi phần chồng được làm tròn thành số pixel nguyên và tối thiểu là ba pixel.

## Sử dụng họa tiết lặp

Tệp tải xuống chứa một ô PNG trong mọi chế độ xem trước. Đối với nền web, đặt `background-repeat: repeat` trong CSS. Với vật liệu 3D, dùng chế độ lặp trên cả hai trục. Với họa tiết độ cao thang xám, [công cụ tạo bản đồ pháp tuyến](../normal-map-generator/) có thể nối các cạnh khi tính chi tiết bề mặt.
