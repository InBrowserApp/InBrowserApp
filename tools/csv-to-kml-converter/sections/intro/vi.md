## Chuyển hàng bảng tính thành dấu địa điểm Google Earth

Mở tệp CSV hoặc TSV UTF-8, hoặc dán ô từ Excel hay Google Sheets. Kiểm tra dấu phân cách, tiêu đề cột và các trường đã chọn. Mỗi hàng dữ liệu không trống thành một dấu địa điểm; chỉ các cột được chọn được xuất. Xử lý diễn ra trong trình duyệt.

Dùng độ thập phân WGS 84; nam và tây là số âm. Khi không có tiêu đề, đặt vĩ độ trước và kinh độ thứ hai. Nếu dùng dấu phẩy thập phân, phân cách cột bằng tab hoặc dấu chấm phẩy. Ví dụ hàng `48.8583,2.2945` thành `2.2945,48.8583` trong KML vì kinh độ đứng trước trong tệp.

## Tên, mô tả và đường đi

Chọn cột tên để gắn nhãn mỗi điểm và cột mô tả để đưa văn bản thuần vào bong bóng thông tin. Độ cao là tùy chọn, tính bằng mét trên mực nước biển. Để trống độ cao sẽ đặt điểm trên mặt đất.

Chọn đường đi để nối ít nhất hai điểm theo thứ tự hàng. Đường bám mặt đất và bỏ qua độ cao của điểm; nó không đi theo đường sá. Sửa lỗi đầu tiên được báo trước khi tải. Bản xem trước hiển thị tối đa năm điểm, còn tệp tải xuống gồm tất cả điểm.

Mở tệp đã lưu trong Google Earth hoặc [trình xem KML](../kml-viewer/). Để chuyển ngược, dùng [KML sang CSV](../kml-to-csv-converter/). Với thiết bị GPS, thử [CSV sang GPX](../csv-to-gpx-converter/).
