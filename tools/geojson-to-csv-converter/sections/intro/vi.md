## Xuất bảng thuộc tính GeoJSON sang CSV

Mở tệp `.geojson` hoặc `.json`, hay dán Feature hoặc FeatureCollection của GeoJSON. Kiểm tra bản xem trước bảng rồi tải tệp CSV mã hóa UTF-8, với mỗi đối tượng trên một hàng. Công cụ dùng các khóa trong `properties` làm tên cột. Để đưa hình học hoặc mã định danh cấp cao nhất của đối tượng vào bảng, hãy thêm thông tin đó vào `properties`.

## Giữ lại cột và giá trị từ mọi đối tượng

Công cụ tạo cột ngay cả khi thuộc tính chỉ xuất hiện ở một số đối tượng. Thuộc tính bị thiếu hoặc mang giá trị null xuất hiện dưới dạng ô trống. Mảng và đối tượng được lưu dưới dạng văn bản JSON trong một ô. Chuỗi chứa dấu phẩy, dấu ngoặc kép hoặc dấu xuống dòng được đặt trong dấu ngoặc kép để có thể mở CSV dưới dạng bảng. CSV giữ đầy đủ chữ số của những mã định danh dạng số dài.

## Mở CSV trong bảng tính hoặc phần mềm GIS

Dùng tệp CSV trong Excel, LibreOffice, QGIS hoặc tập lệnh xử lý dữ liệu. Khi nhập vào bảng tính, hãy đặt kiểu dữ liệu của cột mã định danh là văn bản nếu cần giữ đủ chữ số. Bản xem trước hiển thị vài hàng đầu để kiểm tra nhanh. Tệp được tạo trong trình duyệt của bạn và chứa tất cả các hàng.

Khi tên thuộc tính hoặc giá trị văn bản trông giống công thức bảng tính, tùy chọn **Ngăn bảng tính thực thi công thức** sẽ xuất hiện và được bật mặc định. Khi tải xuống, công cụ thêm một dấu nháy đơn vào đầu nội dung đó. Bỏ chọn tùy chọn này để xuất nguyên văn.
