## Tăng độ dày lớp cách nhiệt thay đổi kết quả thế nào?

Nhập độ dày tính bằng milimét và hệ số dẫn nhiệt **λ** tính bằng W/(m·K) cho từng lớp liên tục của tường ngoài. Dùng giá trị thiết kế phù hợp với sản phẩm và điều kiện sử dụng trong bảng thông số kỹ thuật. Các vật liệu cách nhiệt có độ dày tương tự vẫn có thể có hệ số dẫn nhiệt khác nhau. Cùng độ dày, λ càng thấp thì nhiệt trở càng cao.

Thử ví dụ với **100 mm** vật liệu cách nhiệt có λ = 0,040 và **200 mm** khối xây có λ = 1,0. Chỉ đổi lớp cách nhiệt thành **150 mm** thì hệ số U của tường giảm từ khoảng **0,348** xuống **0,243 W/(m²·K)**. Với cùng diện tích và chênh lệch nhiệt độ, lượng nhiệt truyền qua phần tường này giảm khoảng 30%.

## Từ nhiệt trở từng lớp đến hệ số U của tường

Chia độ dày tính bằng mét cho hệ số dẫn nhiệt để tìm nhiệt trở từng lớp: **R = (mm ÷ 1000) ÷ λ**. Hai lớp ban đầu lần lượt có nhiệt trở 2,5 và 0,2 m²·K/W. Với dòng nhiệt nằm ngang, máy tính cộng một lần nhiệt trở bề mặt quy ước 0,13 ở trong và 0,04 ở ngoài cho mỗi bức tường.

- Tổng R = 0,13 + 2,5 + 0,2 + 0,04 = **2,87 m²·K/W**.
- Hệ số truyền nhiệt U = 1 ÷ 2,87 ≈ **0,34843 W/(m²·K)**.

R càng cao và U càng thấp thì cách nhiệt càng tốt. Đây là các giá trị R theo hệ mét. Không nhập chỉ số R cách nhiệt theo hệ Mỹ vào ô hệ số dẫn nhiệt.

Nhân U với diện tích tường đã trừ cửa đi và cửa sổ, rồi nhân với chênh lệch nhiệt độ. Với diện tích 20 m² và chênh lệch 20 °C, công suất nhiệt thất thoát lần lượt khoảng 139 W và 97 W.

## Khi nào nên dùng kết quả ước tính này?

Dùng để so sánh các lớp liên tục, đồng nhất trong điều kiện ổn định. Thanh khung, vật cố định và các mối nối tạo thêm đường truyền nhiệt. Lớp không khí cần giá trị nhiệt trở riêng, và độ ẩm có thể làm thay đổi hệ số dẫn nhiệt. Mô hình này không xác định sự tuân thủ quy chuẩn hay dự đoán ngưng tụ.

Để tính lượng vật liệu, dùng [máy tính gạch](../brick-calculator/) hoặc [máy tính tấm thạch cao](../drywall-calculator/).
