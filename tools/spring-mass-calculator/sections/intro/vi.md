## Vật trên lò xo dao động nhanh thế nào?

Nhập khối lượng chuyển động và độ cứng lò xo. Sau khi dịch vật rồi thả, tần số riêng cho biết hệ hoàn thành bao nhiêu chu kỳ mỗi giây. Chu kỳ là thời gian cho một dao động toàn phần từ một biên trở lại cùng biên đó.

Với khối lượng 2 kg và độ cứng 200 N/m, tần số góc là 10 rad/s. Chia cho `2π` được khoảng 1,592 Hz, tức mỗi chu kỳ mất 0,628 giây. Lò xo có độ cứng 0,2 N/mm cho cùng kết quả.

Để kiểm tra, dùng [đồng hồ bấm giờ](../stopwatch/) đo thời gian của mười dao động toàn phần từ đỉnh thứ nhất đến đỉnh thứ mười một rồi chia cho mười.

## Chọn lò xo theo tần số mục tiêu

Chọn độ cứng lò xo làm đại lượng cần tính. Nhập khối lượng, rồi chọn tần số hoặc chu kỳ làm đầu vào thứ hai. Với tải 2 kg và chu kỳ mục tiêu 1 giây, độ cứng cần khoảng 78,96 N/m.

- Tần số góc: `ω = √(k/m)`
- Tần số riêng: `f = ω/(2π)`
- Chu kỳ: `T = 1/f`

Ở đây `k` là độ cứng lò xo theo N/m và `m` là khối lượng theo kg. Với cùng lò xo, tăng khối lượng bốn lần làm chu kỳ tăng hai lần. Nếu đã đo lực và độ biến dạng, dùng [máy tính định luật Hooke](../hookes-law-calculator/) để tìm độ cứng.

## Mô hình áp dụng khi nào?

Phép tính giả định một khối lượng chuyển động, lò xo tuyến tính có khối lượng không đáng kể và không có giảm chấn. Khi đặt thẳng đứng, trọng lực dịch vị trí cân bằng nhưng không đổi tần số riêng. Lò xo nặng, ma sát và biến dạng lớn ngoài miền tuyến tính có thể thay đổi chu kỳ đo được. Với vật nặng dao động trên dây, dùng [máy tính con lắc đơn](../simple-pendulum-calculator/).
