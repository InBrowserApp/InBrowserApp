## Cách đưa tọa độ CSV và Excel lên bản đồ

Mở tệp CSV, XLSX hoặc XLS. Đặt tên cột ở hàng đầu tiên có dữ liệu, với vĩ độ và kinh độ ở hai cột riêng. Nếu sổ làm việc có nhiều trang tính, hãy chọn một trang. Công cụ nhận diện các tiêu đề như `latitude` và `longitude`; nếu dùng tên khác, hãy tự chọn cột. Chọn cột nhãn để hiện tên khi xem một điểm. Nếu không mở được CSV, hãy lưu lại tệp dưới dạng CSV UTF-8 trong ứng dụng bảng tính rồi thử lại.

## Có thể hiển thị tọa độ nào?

Dùng vĩ độ và kinh độ WGS 84 theo độ thập phân, chẳng hạn vĩ độ `40.7128` và kinh độ `-74.0060` của New York. Vĩ độ từ −90 đến 90 và kinh độ từ −180 đến 180. Nếu bảng dùng X và Y, hãy gán X cho kinh độ và Y cho vĩ độ. Các hàng thiếu tọa độ hoặc có tọa độ không hợp lệ được tính vào số hàng đã bỏ qua. Công cụ đọc tọa độ có sẵn, vì vậy cần chuyển đổi địa chỉ và tọa độ phẳng đông, bắc trước.

## Tệp GeoJSON lưu những gì?

Tải dữ liệu điểm trên bản đồ dưới dạng GeoJSON FeatureCollection. Tọa độ được lưu theo thứ tự kinh độ, vĩ độ và mỗi điểm xuất ra mang các giá trị của hàng nguồn dưới dạng thuộc tính. Bạn có thể mở kết quả trong GIS hoặc trình xem GeoJSON khác. Bản đồ và việc xử lý tệp chạy trong trình duyệt.
