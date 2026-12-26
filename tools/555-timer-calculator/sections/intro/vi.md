## Nên dùng chế độ nào của IC định thời 555?

Chọn **Phi ổn** để tạo tín hiệu lặp lại, chẳng hạn đèn LED nhấp nháy hoặc âm báo. Chọn **Đơn ổn** để tạo một xung sau khi kích hoạt. Nhập các điện trở và tụ định thời, rồi chọn đơn vị. Biểu đồ thể hiện đầu ra lý tưởng tại chân 3. Chu kỳ nhiệm vụ là phần trăm thời gian đầu ra ở mức cao trong mỗi chu kỳ.

## Tần số và chu kỳ nhiệm vụ của mạch phi ổn

Trong mạch dao động NE555 thông thường, RA nối nguồn dương với chân xả số 7. RB nối chân 7 với chân 2 và 6 đã nối chung. Tụ điện nối từ điểm nối đó xuống mass. Tụ nạp qua cả hai điện trở từ một phần ba đến hai phần ba điện áp nguồn và xả qua RB.

Với điện trở tính bằng ôm và điện dung tính bằng fara, thời gian tính bằng giây. Thời gian mức cao là `ln(2) × (RA + RB) × C`, thời gian mức thấp là `ln(2) × RB × C`. Cộng hai khoảng để được chu kỳ; tần số là nghịch đảo của chu kỳ. Chia thời gian mức cao cho chu kỳ để được tỷ lệ nhiệm vụ.

Với **10 kΩ, 47 kΩ và 10 µF**, đầu ra ở mức cao khoảng 395.1 ms và mức thấp 325.8 ms. Tần số là **1.387 Hz** và chu kỳ nhiệm vụ là **54.81%**. Với điện trở dương, mạch này luôn có chu kỳ nhiệm vụ trên 50% vì thời gian nạp dài hơn thời gian xả.

## Độ rộng xung đơn ổn

Ở chế độ một xung, điện trở nối nguồn với chân 6 và 7; tụ nối điểm đó xuống mass. Một xung mức thấp ngắn tại chân 2 bắt đầu khoảng định thời. Tụ nạp từ không đến hai phần ba điện áp nguồn. Xung đầu ra kéo dài `ln(3) × R × C`, thường làm tròn thành `1.1 × R × C`. Với 10 kΩ và 10 µF, thời gian khoảng **109.86 ms**.

Các ước tính giả định ngưỡng lý tưởng và mạch chuẩn không có diode điều hướng. Sai số linh kiện, dòng rò tụ điện và độ trễ chuyển mạch ảnh hưởng đến thời gian thực tế. Hãy xem bảng thông số của linh kiện. Dùng [công cụ tính hằng số thời gian RC](../rc-time-constant-calculator/) để tìm hiểu điện áp tụ hoặc [công cụ tính điện trở LED](../led-resistor-calculator/) để chọn điện trở hạn dòng.
