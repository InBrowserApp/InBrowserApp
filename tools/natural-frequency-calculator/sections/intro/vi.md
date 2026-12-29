## Điều gì quyết định tần số riêng của lò xo?

Kéo vật lệch khỏi vị trí cân bằng một chút rồi thả ra. Lò xo kéo vật trở lại, nhưng quán tính khiến vật đi qua vị trí cân bằng. Tần số riêng **f** là số dao động toàn phần mỗi giây, tính bằng hertz. Chu kỳ **T** là thời gian cho một dao động toàn phần, chẳng hạn từ điểm cao nhất xuống điểm thấp nhất rồi trở về.

Với khối lượng **m** tính bằng kg và độ cứng lò xo **k** tính bằng N/m, tần số góc là `ω = √(k/m)` rad/s. Khi đó `f = ω/(2π)` và `T = 1/f`. Giữ nguyên khối lượng, tăng độ cứng lên bốn lần sẽ làm tần số tăng gấp đôi. Ngược lại, tăng khối lượng lên bốn lần sẽ làm chu kỳ tăng gấp đôi.

## Ví dụ với vật nặng 2 kg

Lò xo có độ cứng 200 N/m (0,2 N/mm) cho `ω = √(200/2) = 10 rad/s`. Giá trị này tương đương khoảng **1,59155 Hz** hay **0,628319 s mỗi chu kỳ**. Để kiểm tra, dùng [đồng hồ bấm giờ](../stopwatch/) đo thời gian của mười dao động toàn phần từ đỉnh thứ nhất đến đỉnh thứ mười một rồi chia cho mười.

Để chọn lò xo theo tần số mục tiêu, chọn tính độ cứng lò xo rồi nhập khối lượng và tần số. Với 2 kg và 2 Hz, `k = m(2πf)²` cho khoảng **316 N/m**. Nếu biết chu kỳ, dùng `ω = 2π/T`. Nếu cần tìm khối lượng, dùng `m = k/ω²`.

## Khi nào áp dụng được mô hình này?

Mô hình dùng cho một vật chuyển động và lò xo tuyến tính có khối lượng và lực cản không đáng kể. Trọng lực làm thay đổi vị trí cân bằng của lò xo thẳng đứng nhưng không làm đổi tần số lý tưởng này. Lò xo nặng, ma sát hoặc nhiều bộ phận chuyển động có thể làm chuyển động đo được khác đi. Chỉ riêng ước tính này không thể xác định tải trọng an toàn.

Nếu biết lực và độ giãn, hãy dùng [máy tính định luật Hooke](../hookes-law-calculator/) để tìm độ cứng. Với vật nặng đung đưa trên dây, hãy dùng [máy tính con lắc đơn](../simple-pendulum-calculator/).
