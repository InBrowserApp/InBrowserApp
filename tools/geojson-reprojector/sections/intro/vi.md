## Cách chuyển hệ tọa độ cho các tệp GeoJSON

Mở một hoặc nhiều tệp .geojson hoặc .json. Để trống Hệ tọa độ nguồn để dùng hệ quy chiếu tọa độ được khai báo trong từng tệp. Tệp không khai báo sẽ mặc định dùng WGS 84. Nếu đã biết hệ tọa độ nguồn, hãy nhập để ghi đè cho cả lô. Nhập hệ tọa độ đích, chọn Chuyển hệ tọa độ các tệp, rồi tải một kết quả hoặc tệp ZIP.

## Có thể dùng những hệ tọa độ nào?

Chọn mã EPSG phổ biến như EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) hoặc một múi UTM WGS 84. Bạn cũng có thể nhập chuỗi PROJ hoặc định nghĩa WKT được hỗ trợ. Công cụ chuyển đổi hai giá trị tọa độ đầu tiên và giữ lại các giá trị độ cao hoặc số đo trong tệp. Tọa độ địa lý nhập kinh độ trước, vĩ độ sau. Tọa độ phẳng nhập tọa độ hướng Đông trước, hướng Bắc sau.

## Khi nào nên chọn đầu ra WGS 84

Dùng EPSG:4326 cho GeoJSON theo RFC 7946 với tọa độ kinh độ và vĩ độ. Khi chọn hệ đích khác, GeoJSON sẽ có khai báo hệ tọa độ để phần mềm GIS tương thích đọc được. Tệp, phép chuyển đổi tọa độ và ZIP đều nằm trong trình duyệt.
