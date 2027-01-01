## Cách tính mạch L-Pad cho loa treble

Nếu loa treble có độ nhạy cao hơn loa trầm 3 dB trong cùng điều kiện đo, hãy thử mức suy hao 3 dB. Nhập trở kháng của củ loa và độ suy hao mong muốn dưới dạng số dương. Công cụ tính hai giá trị điện trở sao cho trở kháng đầu vào bằng trở kháng của củ loa trong mô hình tải thuần trở.

Đấu L-Pad sau bộ lọc thông cao của [mạch phân tần loa](../speaker-crossover-calculator/). Hai vòng tròn bên trái là hai đầu vào. Mắc R1 nối tiếp với củ loa và mắc R2 trực tiếp vào hai cực của củ loa để tạo nhánh song song. Trên sơ đồ, Z biểu thị củ loa. L-Pad không thay thế được bộ lọc thông cao.

## Ví dụ với củ loa 8 Ω

Để giảm 6 dB, dùng điện trở nối tiếp khoảng 3,99 Ω và điện trở song song khoảng 8,04 Ω. Khi đưa 10 W vào mạch, R1 tiêu tán khoảng 4,99 W, R2 tiêu tán khoảng 2,50 W và củ loa nhận khoảng 2,51 W.

Để thử các điện trở có sẵn, chọn “Kiểm tra điện trở” rồi nhập giá trị thực tế. Với R1 bằng 4 Ω và R2 bằng 8 Ω, điện áp trên hai cực của cùng củ loa đó bằng một nửa điện áp đầu vào. Độ suy hao khoảng 6,02 dB và trở kháng đầu vào là 8 Ω.

## Công thức và công suất định mức

Với độ suy hao A tính bằng decibel và trở kháng củ loa Z, tỷ số điện áp là `k = 10^(−A/20)`. Hai giá trị điện trở lý tưởng là `R1 = Z(1 − k)` và `R2 = Zk/(1 − k)`. Khi dùng giá trị khác, tổ hợp R2 mắc song song với Z tạo thành nhánh dưới của [mạch chia điện áp](../voltage-divider-calculator/). Cộng R1 với trở kháng tương đương của tổ hợp này để tính trở kháng đầu vào.

Trở kháng thực tế của củ loa thay đổi theo tần số. Hãy kiểm tra tải mà mạch phân tần và ampli phải chịu, đo đáp tuyến tần số và tính đến dung sai của linh kiện. Dùng điện trở công suất có khả năng tản nhiệt tốt và công suất định mức cao hơn công suất tiêu tán đã tính. Tuân theo hướng dẫn của nhà sản xuất về giảm công suất cho phép theo điều kiện hoạt động.
