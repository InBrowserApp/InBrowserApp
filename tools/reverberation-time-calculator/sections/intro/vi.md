## Ước tính thời gian âm vang trong phòng

RT60 là thời gian để mức âm giảm 60 dB sau khi nguồn âm ngừng phát. Nhập **Chiều dài**, **Chiều rộng** và **Chiều cao** đo bên trong phòng hình hộp chữ nhật bằng mét hoặc foot. Nhập hệ số hấp thụ âm cho **Sàn**, **Trần** và **Tường**. Kết quả và các đường suy giảm âm cập nhật theo thông số bạn thay đổi.

## Chọn hệ số hấp thụ âm

Hệ số 0 ứng với bề mặt phản xạ hoàn toàn và 1 ứng với bề mặt hấp thụ hoàn toàn. Tra thông số sản phẩm trong cùng một dải octa, chẳng hạn dải 500 Hz. Ô **Tường** áp dụng cho cả bốn tường. Nếu dùng nhiều vật liệu, hãy tính trung bình các hệ số theo diện tích của từng vật liệu. Với phòng 6 × 4 × 2,7 m và hệ số 0,15 cho sàn, 0,10 cho trần, 0,20 cho tường, diện tích hấp thụ âm tương đương là 16,8 m². RT60 ước tính khoảng 0,62 s theo Sabine và 0,57 s theo Eyring.

## So sánh kết quả của Sabine và Eyring

Sabine ước tính RT60 bằng `0.161 × V / A`, trong đó `V` là thể tích tính bằng mét khối và `A` là tổng các tích của diện tích mỗi bề mặt với hệ số của nó. Eyring dùng `0.161 × V / [−S × ln(1 − A/S)]`, trong đó `S` là tổng diện tích bề mặt. Hai kết quả gần nhau khi độ hấp thụ âm trung bình thấp và chênh lệch nhiều hơn khi độ hấp thụ tăng. Mỗi đường suy giảm cho biết mức âm tương đối từ lúc nguồn ngừng phát đến khi mức âm đạt −60 dB.

## Hiểu phạm vi của mô hình phòng

Cả hai công thức giả định âm thanh lan tỏa khắp phòng và sự hấp thụ âm phân bố trên các bề mặt. Phép tính xét độ hấp thụ của bề mặt tại một dải tần và bỏ qua sự hấp thụ trong không khí. Âm thanh trong phòng thật có thể suy giảm với tốc độ khác nhau tùy tần số hoặc vị trí, nhất là gần tần số cộng hưởng thấp. Dùng kết quả để so sánh các phương án xử lý âm học, rồi đo kiểm trong phòng thực tế.
