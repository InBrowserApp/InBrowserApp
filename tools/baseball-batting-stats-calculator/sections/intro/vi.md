## Cách tính trung bình đánh bóng

Chia số cú đánh an toàn cho số lượt đánh chính thức. 30 cú trong 100 lượt cho kết quả **.300**. Dùng cột AB. Tổng số lần ra đánh (PA) còn tính cả walk, bị bóng ném trúng và các cú đánh hy sinh, vốn không tính vào AB.

Nhập **mọi cú đánh an toàn** vào H. Một home run được tính một lần ở cả H và HR. Trừ số cú hai chốt, ba chốt và home run khỏi H để tìm số cú một chốt. Nếu chỉ biết AB và H, hãy dùng chỉ số trung bình. Các phép tính khác coi ô trống là 0.

## Đọc bộ chỉ số đánh bóng

Thứ tự là trung bình đánh bóng, tỷ lệ lên chốt và chỉ số sức đánh. Ví dụ cho `.300/.372/.490` với OPS là **.862**.

- **AVG** = `H / AB`. Mọi cú đánh an toàn có trọng số như nhau.
- **OBP** = `(H + BB + HBP) / (AB + BB + HBP + SF)`. Với 10 walk, 2 lần bị bóng ném trúng và 1 cú bóng bổng hy sinh, cầu thủ lên chốt 42 lần trong 113 cơ hội hợp lệ. Tính cả walk có chủ đích vào BB. Không tính cú chạm bóng hy sinh.
- **SLG** = `TB / AB`. 19 cú một chốt, 6 cú hai chốt, 2 cú ba chốt và 3 home run cho tổng số chốt là `19 + 2 × 6 + 3 × 2 + 4 × 3 = 49`. Walk và cướp chốt không làm tăng TB.
- **OPS** = `OBP + SLG`. Cộng hai giá trị trước khi làm tròn đến ba chữ số thập phân. SLG và OPS có thể vượt 1.000.

## Gộp nhiều trận

Cộng số lần trước khi tính tỷ lệ. 1 cú an toàn trong 2 lượt rồi 1 trong 4 cho tổng 2 trong 6, tức **.333**. Lấy trung bình hai tỷ lệ sẽ cho kết quả sai .375.

Nếu chỉ có một walk, OBP là 1.000 nhưng không có lượt đánh chính thức nên AVG, SLG và OPS không xác định. Dùng [bộ đếm](../tally-counter/) để ghi số lần hoặc [bảng điểm trực tuyến](../online-scoreboard/) để theo dõi điểm.
