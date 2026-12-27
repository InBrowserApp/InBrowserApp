## Chọn chiều rộng đường mạch PCB

Nhập dòng điện liên tục, độ dày đồng và độ tăng nhiệt cho phép. So sánh lớp ngoài và lớp trong trước khi đi đường nguồn. Để kiểm tra đường mạch hiện có, chọn **Tìm dòng điện** và nhập chiều rộng nhỏ nhất bằng mm hoặc mil. Một mil bằng 0,001 inch hay 0,0254 mm.

Lấy nhiệt độ mục tiêu của đường mạch trừ nhiệt độ môi trường. Nếu môi trường là 40 °C và mục tiêu là 50 °C, hãy nhập 10 °C. Trọng lượng đồng tính bằng ounce trên mỗi foot vuông. Giá trị đặt sẵn dùng 35 µm cho mỗi oz/ft². Chọn độ dày tùy chỉnh nếu nhà sản xuất chỉ định độ dày thành phẩm khác.

## Ví dụ đường mạch 2 A

Với đồng dày 35 µm và độ tăng nhiệt 10 °C, chiều rộng ước tính là **0,78144 mm** ở lớp ngoài và **2,0329 mm** ở lớp trong. Mô hình giả định đường mạch trên bề mặt tản nhiệt dễ hơn. Làm tròn chiều rộng lên theo lưới đi dây thực tế và kiểm tra đoạn hẹp nhất trong [trình xem Gerber](../gerber-viewer/).

## Công thức và giới hạn

Công thức khớp đường cong IPC-2221 thông dụng là `I = k × ΔT^0.44 × A^0.725`. Dòng điện I tính bằng ampere, ΔT tính bằng độ C và diện tích mặt cắt đồng A tính bằng mil vuông. Hệ số k là 0,048 cho lớp ngoài và 0,024 cho lớp trong. Để tìm chiều rộng, tính diện tích rồi chia cho độ dày đồng tính bằng mil.

Công cụ báo ngoại suy khi chiều rộng vượt 400 mil, dòng điện vượt 35 A ở lớp ngoài hoặc 17,5 A ở lớp trong, độ tăng nhiệt ngoài 10–100 °C hoặc đồng ngoài 0,5–3 oz/ft². Ngay cả trong phạm vi này, mặt phẳng lân cận, luồng khí, via và cấu trúc bo mạch vẫn có thể ảnh hưởng nhiệt độ. Kiểm tra thiết kế quan trọng theo hướng dẫn IPC-2152 và thử nghiệm bo mạch thực tế.

Ước tính nhiệt này không xác định mức sụt áp có thể chấp nhận. Đường mạch dài có thể cần nhiều đồng hơn. Dùng [định luật Ohm](../ohms-law-calculator/) để kiểm tra sụt áp khi biết điện trở đường mạch.
