## Đo vành và moay-ơ

Dùng milimét cho mọi kích thước. **Đường kính hiệu dụng của vành (ERD)** là đường kính giữa đầu dự kiến của hai nan đối diện. Kiểm tra xem số liệu của nhà sản xuất vành có tính đến núm nan và vòng đệm bạn định dùng hay không. Để đo, lắp hai nan đã biết chiều dài vào hai lỗ vành đối diện, vặn núm nan đến độ sâu dự kiến, kéo hai nan về phía nhau rồi cộng khoảng cách giữa mặt trong hai đầu cong vào tổng chiều dài hai nan.

Đo **đường kính vòng chia mặt bích (PCD)** giữa tâm hai lỗ nan đối diện trên cùng mặt bích. Đường kính lỗ là độ rộng của một lỗ khoan. Ở mỗi bên, đo dọc trục từ trung điểm giữa hai mặt tiếp xúc của moay-ơ với ngàm khung đến mặt phẳng giữa của mặt bích đó. Bộ líp sau thường làm khoảng trống bên phải nhỏ hơn.

## Bánh 32 nan, đan chéo ba

Với ERD 600 mm và lỗ moay-ơ 2,6 mm, nhập 32 nan và 3 lần bắt chéo ở mỗi bên. Mặt bích trái có PCD 58 mm và khoảng cách tâm 35 mm cho kết quả **290,9 mm**. Bên phải có PCD 52 mm và khoảng cách 18 mm cho **290,3 mm**. Mỗi bên cần 16 nan.

Với mỗi bên, đặt `R = ERD / 2`, `r = PCD / 2`, `d` là khoảng cách tâm và `h` là đường kính lỗ moay-ơ. Góc tính bằng độ là `a = 360 × số lần bắt chéo / số nan mỗi bên`. [Định lý cosin](/vi/tools/triangle-calculator/) cho khoảng cách trong mặt phẳng. Tính thêm khoảng cách dọc trục và trừ bán kính lỗ được `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Chọn chiều dài để đặt mua

Phép tính giả định các lỗ cách đều và đan xen theo kiểu thông thường. Không bắt chéo là kiểu đan xuyên tâm. Ngay cả kiểu đan nằm trong giới hạn tính toán 90° cũng có thể vướng đầu nan bên cạnh. Tuân theo giới hạn của nhà sản xuất moay-ơ, nhất là với phanh đĩa và bánh chủ động.

Trước khi làm tròn, so sánh kết quả với kích cỡ đang bán và kiểm tra độ ăn ren với núm nan. Moay-ơ nan thẳng, vành lệch tâm và số nan hai bên không bằng nhau cần cách tính hình học khác. Để so sánh tỷ số truyền, dùng [máy tính tỷ số truyền xe đạp](/vi/tools/bike-gear-calculator/).
