## Kiểm tra bản vẽ cắt laser trước khi gửi gia công

Mở tệp SVG hoặc DXF ASCII để xem các đường bao vector cần cắt. Bản xem trước đánh dấu đầu mút hở và đoạn thẳng trùng, hiển thị chiều rộng và chiều cao bản vẽ, đồng thời ước tính tổng chiều dài đường cắt. Thử bản vẽ giá đỡ mẫu để làm quen với các dấu trước khi kiểm tra bản vẽ của bạn.

## Đọc các dấu và chiều dài đường cắt

- **Đầu mút hở** đánh dấu các điểm đầu hoặc cuối không nối với đoạn khác. Kiểm tra xem các đường bao cần cắt đã khép kín chưa, kể cả quanh lỗ và rãnh. Đường khắc có thể được để hở theo chủ ý.
- **Đoạn thẳng trùng** đánh dấu những đoạn có cùng hai đầu mút, dù thuận hay ngược chiều. Chương trình cắt có thể chạy qua cạnh đó nhiều lần. Với các đường chỉ chồng lên nhau một phần, có thể cần kiểm tra trong phần mềm chỉnh sửa.
- **Chiều dài đường cắt ước tính** là tổng chiều dài các đoạn vector đã vẽ, tính cả đoạn trùng và đường hở. Chiều dài đường cong được tính theo đường xấp xỉ. Quãng đường máy di chuyển, đoạn dẫn vào và phần bù bề rộng rãnh cắt phụ thuộc vào thiết lập gia công.

Công cụ có thể bỏ qua văn bản, ảnh raster, vùng tô và các đối tượng chưa được hỗ trợ. Chuyển văn bản thành đường bao nếu văn bản là một phần của hình cần cắt. Xuất riêng các đường bao cần cắt khỏi lớp khắc hoặc lớp đường dựng nếu bạn muốn báo cáo chỉ tính các đường cắt.

## Xác nhận tỷ lệ bản vẽ và kích thước tấm phôi

Chiều rộng và chiều cao được đo từ hình học trong tệp. Đường viền hoặc nét thừa có thể khiến số đo lớn hơn kích thước chi tiết dự kiến. Dùng **So với kích thước tấm phôi** nếu bạn biết kích thước phôi có thể dùng theo hướng đặt của bản vẽ.

Công cụ đọc đơn vị bản vẽ DXF nếu tệp có khai báo. Nếu DXF không có đơn vị, hãy chọn đơn vị đã dùng trong phần mềm CAD. Các thuộc tính chiều dài của SVG tuân theo đơn vị SVG tiêu chuẩn, với 96 pixel trên mỗi inch. Trước khi gửi tệp, hãy đối chiếu một cạnh đã biết kích thước với số đo hiển thị ở đây.

[Hướng dẫn chuẩn bị tệp của SendCutSend](https://sendcutsend.com/guidelines/)
