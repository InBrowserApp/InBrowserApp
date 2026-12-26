## Tìm tọa độ từ phương vị và khoảng cách

Để tính điểm tham chiếu từ gợi ý geocaching hoặc ghi chú thực địa, nhập vĩ độ xuất phát trước rồi đến kinh độ. Dùng độ thập phân, ví dụ `51.5074, -0.1278`. Nếu dùng dấu phẩy thập phân, phân cách hai số bằng dấu chấm phẩy. Chuyển đổi [độ, phút và giây](../dms-coordinate-converter/) trước nếu cần.

Nhập hướng theo chiều kim đồng hồ từ hướng bắc thật. Phương vị 0° hoặc 360° chỉ bắc, 90° đông, 180° nam và 270° tây. Số đọc la bàn từ cần hiệu chỉnh theo độ lệch từ địa phương. Chọn đơn vị khoảng cách rồi sao chép điểm đến hoặc dùng làm điểm xuất phát của chặng tiếp theo. Tọa độ được giữ trong trình duyệt.

## Cách tính điểm cuối

Phép tính đi theo đường trắc địa trên ellipsoid WGS 84. Từ `0, 0` đi về phía đông 111319,49 m dọc xích đạo sẽ đến khoảng `0, 1`. Khi qua kinh tuyến 180°, kinh độ chuyển giữa đông và tây.

Phương vị cuối là hướng đi khi đến nơi. Nó có thể khác phương vị ban đầu vì các kinh tuyến hội tụ. Phép tính bỏ qua đường sá, độ cao và địa hình. Để tìm khoảng cách bề mặt ngắn nhất và phương vị ban đầu giữa hai điểm đã biết, dùng [khoảng cách giữa tọa độ GPS](../latitude-longitude-distance-calculator/).
