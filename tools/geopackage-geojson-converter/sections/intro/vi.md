## Chuyển GeoPackage sang GeoJSON

Mở tệp `.gpkg` và chọn lớp vector hoặc bảng thuộc tính. Công cụ xem trước các đối tượng không gian trên bản đồ và chuẩn bị dữ liệu đã chọn dưới dạng GeoJSON FeatureCollection. Tọa độ lớp được hỗ trợ sẽ được chuyển sang kinh độ và vĩ độ WGS 84. Bảng thuộc tính được xuất thành các đối tượng có hình học null.

## Chuyển GeoJSON sang GeoPackage

Mở tệp `.geojson` hoặc `.json` dùng WGS 84. Bạn có thể dùng FeatureCollection, một Feature hoặc hình học độc lập. Công cụ tạo GeoPackage có một lớp vector, sẵn sàng mở trong phần mềm GIS trên máy tính. Tệp chứa hình học, thuộc tính và định nghĩa hệ tọa độ WGS 84.

## Cách lưu tọa độ và thuộc tính

Phép chuyển đổi giữ độ cao khi hình học có tọa độ Z. GeoJSON xuất tọa độ dưới dạng kinh độ, vĩ độ và độ cao nếu có. Đối tượng và mảng trong thuộc tính GeoJSON được lưu dưới dạng văn bản JSON trong GeoPackage. Nếu trường GeoPackage chứa dữ liệu nhị phân, GeoJSON lưu dữ liệu đó dưới dạng văn bản Base64. Tên thuộc tính trùng hoặc được dành riêng sẽ được điều chỉnh để phù hợp với các cột GeoPackage. ID đối tượng GeoJSON gốc được lưu trong một cột riêng. Bản xem trước có thể chỉ hiện một mẫu của lớp lớn; tệp tải về chứa toàn bộ lớp đã chọn.

## Chuyển đổi tệp không cần tải lên

Cả hai chiều chuyển đổi đều chạy trong trình duyệt. Thử ví dụ để khám phá GeoPackage có nhiều lớp, hoặc mở tệp của bạn và tải kết quả.
