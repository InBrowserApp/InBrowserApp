## Kiểm tra gói sản xuất PCB trước khi đặt hàng

Mở gói ZIP bạn định gửi cho đơn vị sản xuất hoặc chọn cùng lúc các tệp Gerber và Excellon riêng lẻ. Trình xem Gerber trực tuyến chồng các tệp lên nhau theo đúng tọa độ khi xuất. Giữ đường viền bo mạch luôn hiển thị, rồi bật tắt các lớp đồng, chống hàn, in ký hiệu và lỗ khoan để kiểm tra độ khớp. Chọn **Vừa khung nhìn** để thấy toàn bộ bản vẽ, sau đó thu phóng và kéo để kiểm tra một pad hoặc lỗ bắt vít.

## Đối chiếu các lớp

- **Đường viền bo mạch** thể hiện biên dạng cắt của PCB. So sánh chiều rộng và chiều cao với thiết kế, đồng thời kiểm tra các phần khoét bên trong.
- **Đồng và chống hàn** thể hiện các chi tiết bằng đồng và các vùng hở của lớp chống hàn. Đối chiếu hai lớp trên cùng một mặt để kiểm tra các pad cần để hở.
- **In ký hiệu** thể hiện các dấu như mã tham chiếu linh kiện và ký hiệu cực tính. Bật tắt lớp này cùng lớp chống hàn để xem có ký hiệu nào đè lên pad hở không.
- **Tệp khoan Excellon** thể hiện vị trí lỗ và rãnh khoan. Kiểm tra xem lỗ via có nằm đúng trên pad và lỗ bắt vít có đúng vị trí không. Dùng **Lật gương** để xem mặt kia mà vẫn giữ các lớp thẳng hàng.

Hãy thử bo mạch mẫu để xem dấu lỗ khoan, lớp đồng và đường viền chồng lên nhau như thế nào trước khi mở tệp của bạn.

## Xuất Gerber và tệp khoan với cùng gốc tọa độ

Dùng Gerber mở rộng (RS-274X hoặc X2) cho hình vẽ và Excellon cho dữ liệu khoan. Khi xuất hai bộ tệp từ phần mềm thiết kế PCB, hãy dùng cùng gốc tọa độ. Nếu lỗ khoan có vẻ bị lệch vị trí hoặc sai tỷ lệ, hãy kiểm tra gốc tọa độ, đơn vị và định dạng tọa độ khi xuất, rồi mở lại các tệp đã cập nhật. Tọa độ Excellon dạng thập phân giúp tránh nhầm lẫn khi phần đầu tệp khoan không ghi rõ số chữ số của tọa độ.

Dùng bản xem trước để kiểm tra hình vẽ đã xuất. Chạy kiểm tra quy tắc thiết kế trong phần mềm PCB và dùng công cụ kiểm tra của nhà sản xuất để đối chiếu với yêu cầu gia công.

[Quy trình sử dụng trình xem Gerber của KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Tài liệu định dạng Gerber của Ucamco](https://www.ucamco.com/en/gerber)
