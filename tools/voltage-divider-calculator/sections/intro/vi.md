## Cách tính mạch chia điện áp

Chọn đại lượng cần tìm. Nhập điện áp đầu vào và cả hai điện trở, hoặc nhập điện áp đầu vào, điện áp đầu ra mong muốn và một điện trở. R1 nối nguồn với nút đầu ra. R2 nối nút đó với đất. Chọn Ω, kΩ hoặc MΩ bên cạnh mỗi điện trở theo giá trị linh kiện.

Khi không có tải, cùng một dòng điện chạy qua hai điện trở. Điện áp đầu ra là điện áp hai đầu R2.

`Vout = Vin × R2 / (R1 + R2)`

Ví dụ, với đầu vào 5 V và R1, R2 đều bằng 10 kΩ, đầu ra là **2,5 V**. Để có 2 V từ nguồn 5 V với R1 bằng 15 kΩ, hãy chọn R2. Điện trở phía dưới cần có là **10 kΩ**.

## Vì sao điện áp đầu ra giảm khi có tải

Tải thuần trở RL nối từ đầu ra xuống đất mắc song song với R2. Thay R2 trong công thức bằng `R2 × RL / (R2 + RL)`. Với hai điện trở 10 kΩ ở trên, thêm tải 10 kΩ sẽ làm điện trở tương đương của nhánh dưới giảm còn 5 kΩ. Đầu ra giảm xuống khoảng **1,667 V** và dòng điện từ nguồn khoảng 0,333 mA.

Khi tìm R2, điện trở nhánh dưới cần có là `R1 × Vout / (Vin − Vout)` và phải nhỏ hơn RL. Nếu không, không có giá trị R2 dương hữu hạn nào đạt được mục tiêu.

## Chọn giá trị điện trở thực tế

Mô hình này giả định nguồn một chiều lý tưởng và điện trở cố định. Dùng mạch chia cho tín hiệu hoặc điện áp tham chiếu. Thiết bị có dòng tiêu thụ thay đổi có thể làm điện áp thay đổi đáng kể. Kiểm tra dung sai điện trở và giới hạn đầu vào trước khi kết nối phần cứng.

Dùng [định luật Ohm](/tools/ohms-law-calculator/) để kiểm tra công suất tiêu tán hoặc xem điện áp rơi trên từng phần tử trong [phòng thí nghiệm mạch DC](/tools/dc-circuit-lab/).
