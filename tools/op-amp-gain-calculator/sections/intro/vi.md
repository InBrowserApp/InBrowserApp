## Tính độ lợi op-amp hoặc chọn điện trở hồi tiếp

Chọn mạch khuếch đại đảo, mạch khuếch đại không đảo hoặc mạch theo điện áp. Chọn **Độ lợi vòng kín** để tính độ lợi từ hai điện trở, hoặc chọn **Giá trị điện trở hồi tiếp** để tìm điện trở cho độ lợi mục tiêu. Tùy kiểu mạch, sơ đồ đánh dấu điện trở đầu vào Rᵢₙ, điện trở tham chiếu Rg và điện trở hồi tiếp Rf. Mạch theo điện áp nối trực tiếp đầu ra với đầu vào đảo và có độ lợi bằng 1.

Mạch khuếch đại đảo có độ lợi mang dấu −Rf/Rᵢₙ. Mạch khuếch đại không đảo có độ lợi 1 + Rf/Rg. Ví dụ, điện trở tham chiếu 10 kΩ và điện trở hồi tiếp 90 kΩ cho độ lợi không đảo 10 V/V. Với điện áp tham chiếu 0 V và đầu vào 0.2 V, đầu ra lý tưởng là 2 V.

## Đặt điện áp tham chiếu và kiểm tra dải điện áp đầu ra

Các mạch dùng điện trở tính đầu ra theo Vout = Vref + A × (Vin − Vref), trong đó A là độ lợi có dấu. Trong mạch đảo, Vref nối với đầu vào không đảo. Trong mạch không đảo, một đầu của Rg nối với Vref. Đặt điện áp tham chiếu thành 0 V khi dùng mass làm mốc, hoặc nhập điện áp phân cực mong muốn nếu tín hiệu cần phân cực.

Đặt giới hạn dưới và trên của dải điện áp đầu ra theo linh kiện và tải dự kiến. Công cụ hiển thị đầu ra lý tưởng, rồi giới hạn điện áp nếu giá trị đó vượt khỏi dải đã nhập. Ví dụ, nếu đầu ra lý tưởng là 6 V còn giới hạn trên là 4.5 V, đầu ra sau khi giới hạn sẽ là 4.5 V. Hãy xem bảng thông số của linh kiện để biết dải điện áp đầu ra ứng với điện áp cấp nguồn và tải của bạn.

## Phạm vi của mô hình lý tưởng

Công cụ tính theo mô hình hồi tiếp điện trở lý tưởng và giới hạn đầu ra bạn đã đặt. Giá trị điện trở hồi tiếp được tính chính xác từ độ lợi mục tiêu trước khi làm tròn để hiển thị. Nếu chọn một giá trị điện trở tiêu chuẩn gần nhất, hãy nhập giá trị đó ở chế độ **Độ lợi vòng kín** để kiểm tra kết quả. Cần kiểm tra riêng dải điện áp đồng pha đầu vào, điện áp lệch, băng thông, tốc độ biến thiên điện áp đầu ra và dòng điện đầu ra của linh kiện thực tế.
