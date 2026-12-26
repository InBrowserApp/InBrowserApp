## Cần bao nhiêu dây cho anten lưỡng cực nửa bước sóng?

Nhập tần số mục tiêu theo MHz cho anten lưỡng cực dây thẳng cấp nguồn ở giữa. Hai nhánh đi từ điểm cấp nguồn đến hai đầu đối diện. Tổng chiều dài gồm cả hai nhánh, không gồm dây cấp. Ở 7,2 MHz, bắt đầu với ước tính tổng 65 ft (19,812 m), hay 32,5 ft (9,906 m) mỗi nhánh. Chừa thêm dây để nối và điều chỉnh.

Quy tắc kinh nghiệm phổ biến là `L = 468 / f`, với tổng chiều dài theo foot và tần số theo MHz. Nhân 0,3048 để đổi sang mét. Do hiệu ứng đầu mút, dây thường ngắn hơn nửa [bước sóng trong không gian tự do](../wavelength-calculator/). Đường kính dây, lớp cách điện, độ cao và vật gần đó đều có thể làm đổi cộng hưởng.

## Cách điều chỉnh anten sau khi đo

Chọn **Điều chỉnh anten lưỡng cực hiện có**. Nhập chiều dài hiện tại của một nhánh và tần số cộng hưởng cơ bản đo được gần mục tiêu. Giữ nguyên cách lắp đặt. Chiều dài mới mỗi nhánh xấp xỉ `L × f₁ / f₂`, với L là chiều dài hiện tại, f₁ là tần số đo và f₂ là mục tiêu.

Ví dụ, nếu mỗi nhánh dài 10 m và cộng hưởng ở 7,1 MHz thay vì 7,2 MHz, rút ngắn mỗi bên khoảng 13,9 cm. Nếu cộng hưởng quá cao, kéo dài cả hai bên. Gập lại một ít dây ở mỗi đầu và đo lại trước khi cắt hẳn. Tỷ số sóng đứng (SWR) thấp không tự chứng minh có cộng hưởng.

Đặt anten cách xa đường dây điện. Ngắt máy phát trước khi chạm vào dây.
