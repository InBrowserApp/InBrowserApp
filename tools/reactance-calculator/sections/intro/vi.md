## Cách tính dung kháng và cảm kháng

Chọn **Tụ điện** hoặc **Cuộn cảm**, chọn đại lượng cần tìm rồi nhập hai giá trị đã biết. Với tín hiệu hình sin, điện kháng mô tả sự cản trở dòng điện xoay chiều do linh kiện tích trữ và hoàn trả năng lượng. Độ lớn của điện kháng được đo bằng ôm (Ω).

- **Tụ điện** — `X_C = 1 / (2πfC)`. Tụ điện 100 nF ở 1 kHz có dung kháng khoảng 1.591,55 Ω. Ở 10 kHz, giá trị chỉ còn 159,15 Ω. Dùng [máy tính mã tụ điện](../capacitor-code-calculator/) để đọc ký hiệu như 104.
- **Cuộn cảm** — `X_L = 2πfL`. Cuộn cảm 10 mH ở 1 kHz có cảm kháng khoảng 62,83 Ω. Ở 10 kHz, giá trị tăng lên 628,32 Ω.

Trong các công thức, tần số `f` tính bằng hertz, điện dung `C` tính bằng farad và điện cảm `L` tính bằng henry. Hãy kiểm tra đơn vị bên cạnh mỗi giá trị. Một microfarad (µF) bằng 1.000 nanofarad (nF).

## Tìm giá trị linh kiện hoặc tần số

Ví dụ, để có dung kháng 100 Ω ở 1 kHz, chọn **Điện dung** và nhập hai giá trị đó. Điện dung cần thiết khoảng 1,592 µF. Cuộn cảm có cùng độ lớn điện kháng ở tần số đó cần khoảng 15,92 mH.

Để tìm tần số, dùng `f = 1 / (2πCX_C)` cho tụ điện hoặc `f = X_L / (2πL)` cho cuộn cảm.

## Vì sao trở kháng của tụ điện có dấu âm?

Máy tính sử dụng độ lớn dương. Theo quy ước phasor thông thường, trở kháng của tụ điện là `Z = −jX_C` và của cuộn cảm là `Z = +jX_L`. Đơn vị ảo `j` biểu thị độ lệch pha một phần tư chu kỳ. Trong mạch nối tiếp, hai điện kháng trái dấu này có thể triệt tiêu nhau. Tìm hiểu cộng hưởng bằng [máy tính đồ thị Bode RC và RLC](../rc-rlc-bode-plot/).

Ở trạng thái xác lập một chiều, tụ điện lý tưởng tương đương mạch hở còn cuộn cảm lý tưởng tương đương ngắn mạch. Hãy dùng tần số dương tại đây. Linh kiện thực có điện trở và các hiệu ứng ký sinh, đặc biệt gần tần số tự cộng hưởng. Hãy kiểm tra đường cong trở kháng của nhà sản xuất khi chọn linh kiện thực.
