## Bố trí vòng bu lông

Đường kính vòng chia (PCD) là đường kính của vòng tròn đi qua **tâm** các lỗ. Đường kính ngoài của mặt bích có thể lớn hơn nhiều. Nhập PCD và số lỗ cách đều, sau đó đặt tọa độ tâm theo gốc tọa độ trên bản vẽ.

Góc đầu tiên được đo từ chiều dương trục X về phía chiều dương trục Y. Dùng 0° cho lỗ ngoài cùng bên phải hoặc 90° cho lỗ trên cùng. Đổi chiều đánh số không làm dịch chuyển lỗ đầu tiên. Bảng luôn hiển thị góc đo ngược chiều kim đồng hồ từ chiều dương trục X.

## Tìm PCD từ các lỗ kề nhau

Đo khoảng cách thẳng giữa tâm hai lỗ kề nhau, không đo chiều dài cung theo vành. Với các lỗ cùng đường kính, đo giữa hai mép ngoài cùng dọc theo đường nối tâm rồi trừ đi một đường kính lỗ. Cách này cũng áp dụng khi số lỗ là số lẻ.

Với N lỗ, bước góc là 360° / N. Khoảng cách tâm hai lỗ kề nhau là PCD × sin(180° / N). Chia khoảng cách đó cho cùng giá trị sin để tìm PCD. Sáu lỗ có khoảng cách tâm kề nhau 50 mm cho PCD 100 mm và bước góc 60°.

## Kiểm tra tọa độ trước khi gia công

Với góc θ và bán kính R = PCD / 2, cộng R × cos(θ) vào tọa độ X của tâm và R × sin(θ) vào tọa độ Y của tâm. Trong ví dụ trên với tâm (0; 0), hai lỗ đầu tiên ở 0° và 60° lần lượt có tọa độ (50; 0) và xấp xỉ (25; 43,30127) mm.

Sao chép bảng hoặc lưu dưới dạng CSV. Khi nhập đường kính lỗ, DXF chỉ chứa các đường tròn lỗ theo đơn vị đã chọn. Kiểm tra bằng [trình xem DXF](../dxf-viewer/) và đối chiếu tỷ lệ, khoảng cách đến mép và khoảng hở với bản vẽ. Máy tính này không chọn kích thước chi tiết liên kết hay kiểm tra khả năng chịu tải. Dùng [máy tính hình tròn](../circle-calculator/) để tính chu vi và diện tích.
