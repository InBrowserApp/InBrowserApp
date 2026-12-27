## Đo cuộn còn lại mà không cần tháo

Đo toàn bộ đường kính qua tâm cuộn. Sau đó đo **đường kính ngoài của lõi**, bao gồm cả thành ống. Lỗ ở giữa nhỏ hơn. Nếu vật liệu được cuốn không có lõi, hãy nhập 0 cho đường kính lõi.

Dùng độ dày của một lớp, bao gồm lớp keo hoặc lớp lót còn trên cuộn. Với màng hoặc giấy mỏng, đo độ dày 20 lớp rồi chia cho 20. Một mil bằng 0,001 inch hoặc 25,4 µm. Chỉ biết định lượng giấy theo g/m² thì không thể xác định độ dày.

## Cách tính chiều dài cuộn

Nhìn từ đầu cuộn, vật liệu lấp đầy phần giữa hai đường tròn. Khi tháo ra, cùng mặt cắt đó tạo thành một hình chữ nhật dài. Chiều dài L nhân với độ dày một lớp t bằng diện tích vành khăn. Chiều rộng cuộn được triệt tiêu trong phép tính.

`L = π × (D² − d²) / (4t)`

Dùng cùng đơn vị cho đường kính cuộn D, đường kính lõi d và độ dày t. Công cụ sẽ chuyển đổi đơn vị. Với cuộn đường kính 120 mm, lõi 40 mm và vật liệu dày 100 µm, độ dày cuộn theo bán kính là 40 mm và chiều dài ước tính là **100,53 m**.

## Kiểm tra giá đỡ hoặc ước tính độ dày một lớp

- Chọn **Đường kính cuộn** để kiểm tra chiều dài đã biết có vừa không. Đường kính ngoài là `D = √(d² + 4Lt / π)`. Chừa khoảng trống để cuộn quay.
- Chọn **Độ dày vật liệu** nếu biết chiều dài ban đầu của cuộn đầy. Kết quả là độ dày hiệu dụng của một lớp đã cuốn. Dùng kết quả này để ước tính phần còn lại của cuộn tương tự.

Phép ước tính giả định cuộn được quấn đều. Khe hở không khí, sự nén ép hoặc cuộn bị dẹt có thể làm thay đổi kết quả. Với giấy dán tường có họa tiết lặp lại, dùng [công cụ tính giấy dán tường](../wallpaper-calculator/) để lên kế hoạch cắt. Với sợi in 3D tròn, hãy ước tính [lượng sợi còn lại theo khối lượng](../remaining-filament-calculator/).
