## Cách chọn điện trở cho LED

Nhập điện áp nguồn DC, điện áp thuận của một LED tại dòng dự kiến, dòng đó bằng miliampe và số LED giống nhau mắc nối tiếp. Xem bảng dữ liệu LED. Điện áp thuận thay đổi theo linh kiện, dòng và nhiệt độ, ngay cả giữa các LED cùng màu.

Với nguồn **5 V**, một LED **2 V** và dòng mục tiêu **12 mA**, điện trở chịu 3 V. Điện trở tính được là 250 Ω; giá trị E24 đầu tiên không nhỏ hơn là **270 Ω**. Ở các điện áp đã nêu, dòng khoảng 11,11 mA và điện trở tiêu tán 33,33 mW.

## Công thức điện trở nối tiếp và giá trị E24

Trừ tổng điện áp LED khỏi điện áp nguồn. Chia điện áp còn lại cho dòng mục tiêu tính bằng ampe theo [định luật Ohm](/vi/tools/ohms-law-calculator/). Với dòng tính bằng miliampe, công thức điện trở theo ohm là `R = 1000 × (Vs − N × Vf) / I`. Nếu nguồn không đủ cho tất cả sụt áp LED và còn điện áp cho điện trở, hãy giảm số LED nối tiếp.

E24 là dãy 24 giá trị điện trở ưu tiên trong mỗi khoảng gấp mười. Làm tròn lên giữ dòng ước tính không vượt mục tiêu ở điều kiện danh định. Dùng [máy tính mã màu điện trở](/vi/tools/resistor-color-code-calculator/) để kiểm tra các vạch trên linh kiện.

## Cần công suất định mức bao nhiêu?

Công suất điện trở theo watt là `P = V² / R`, trong đó V là điện áp hai đầu điện trở. Kiểm tra điện áp nguồn tối đa, điện áp thuận LED tối thiểu và điện trở tối thiểu kể cả sai số. Tính đến nhiệt và đường cong giảm định mức của nhà sản xuất. Không dùng dòng cực đại tuyệt đối của LED làm mục tiêu.

Dùng điện trở riêng cho mỗi nhánh song song. Máy tính dành cho mạch LED báo DC điện áp thấp. LED công suất cao thường cần bộ điều khiển dòng không đổi.
