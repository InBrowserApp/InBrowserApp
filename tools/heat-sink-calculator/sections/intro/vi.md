## Nên chọn bộ tản nhiệt nào?

Dùng nhiệt trở tối đa để sàng lọc các bộ tản nhiệt cho một linh kiện công suất làm việc ở tải ổn định. Với cùng công suất nhiệt truyền qua, nhiệt trở tính bằng °C/W càng thấp thì mức tăng nhiệt độ càng nhỏ. Giá trị tính bằng K/W cũng có cùng trị số. Hãy so sánh thông số ở lưu lượng gió và hướng lắp đặt dự kiến bên trong hộp thiết bị.

Nhập phần công suất tiêu tán thành nhiệt trong linh kiện, tránh nhầm với công suất cấp cho tải. Ví dụ, bộ ổn áp tuyến tính có độ sụt áp 5 V ở dòng điện 2 A sẽ tiêu tán khoảng 10 W nếu bỏ qua dòng điện nuôi chính bộ ổn áp. Với tải thuần trở, bạn có thể dùng [máy tính định luật Ohm](../ohms-law-calculator/) để tìm công suất.

Dùng nhiệt độ không khí cao nhất dự kiến gần bộ tản nhiệt. Chọn giới hạn thiết kế thấp hơn nhiệt độ mối nối tối đa tuyệt đối của linh kiện. Tra RθJC trong tài liệu kỹ thuật ứng với mặt vỏ tiếp xúc với bộ tản nhiệt. RθCS gồm nhiệt trở của miếng đệm hoặc keo tản nhiệt và nhiệt trở tiếp xúc khi lắp. Không dùng nhiệt trở từ mối nối đến môi trường thay cho một trong hai giá trị này.

## Tính nhiệt trở của bộ tản nhiệt như thế nào?

Nhiệt trở tối đa cho phép từ bộ tản nhiệt đến môi trường được tính bằng `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Giả sử công suất tiêu tán là 10 W, nhiệt độ môi trường 40 °C, giới hạn nhiệt độ mối nối 100 °C, nhiệt trở từ mối nối đến vỏ 1,5 °C/W và nhiệt trở qua lớp tiếp xúc 0,5 °C/W. Khi đó, nhiệt trở danh định của bộ tản nhiệt phải từ 4 °C/W trở xuống. Máy tính làm tròn xuống khi cần rút gọn số chữ số thập phân của giá trị tối đa.

Nhập nhiệt trở dự kiến 3 °C/W để kiểm tra nhiệt độ. Bắt đầu từ nhiệt độ môi trường 40 °C, lần lượt cộng mức tăng 30 °C qua bộ tản nhiệt, 5 °C qua lớp tiếp xúc và 15 °C bên trong linh kiện. Nhiệt độ đế bộ tản nhiệt đạt 70 °C, vỏ linh kiện 75 °C và mối nối 90 °C. Khoảng dự phòng đến giới hạn là 10 °C.

## Khi nào có thể áp dụng kết quả ước tính?

Mô hình nhiệt trở nối tiếp này giả định gần như toàn bộ nhiệt truyền qua vỏ và bộ tản nhiệt. Mô hình không xét trường hợp nhiệt truyền đáng kể qua bo mạch, nhiều linh kiện dùng chung bộ tản nhiệt hoặc tải dạng xung ngắn. Lưu lượng gió, áp suất tiếp xúc và tổn hao công suất có thể thay đổi khi hoạt động. Hãy đo kiểm nhiệt độ trong điều kiện bất lợi nhất trước khi sử dụng kết quả ước tính.
