## Chuyển TopoJSON sang GeoJSON

Mở tệp `.topojson` hoặc `.json`. Xuất tất cả đối tượng có tên thành một GeoJSON FeatureCollection hoặc chọn một đối tượng để tải riêng. Công cụ mở rộng các cung chung thành tọa độ đối tượng và áp dụng phép biến đổi lưu trong TopoJSON.

## Chuyển GeoJSON sang TopoJSON

Mở GeoJSON FeatureCollection, Feature hoặc hình học độc lập. Công cụ tạo cấu trúc topology TopoJSON với một đối tượng có tên và dùng lại các cung dọc theo ranh giới chung. Độ chính xác tọa độ theo dữ liệu nguồn; thuộc tính và ID đối tượng được giữ cùng hình học. Các đường có giá trị tọa độ bổ sung như độ cao chỉ dùng chung cung khi toàn bộ đường trùng khớp.

## Khi nào dùng từng định dạng

TopoJSON nhóm các hình dạng liên kết qua cung chung, hữu ích cho bản đồ các vùng và ranh giới kề nhau. GeoJSON cung cấp tọa độ riêng cho từng đối tượng và có thể dùng trong trình chỉnh sửa địa lý, công cụ GIS và bản đồ web. Thử ví dụ để xem các quận liền kề và một đối tượng nhà ga riêng.

## Xem trước và tải kết quả

Bản đồ xem trước các đối tượng có tọa độ địa lý. Tệp tải về chứa toàn bộ phần đã chọn, gồm cả các hàng ngoài bản xem trước bản đồ. Phép chuyển đổi dùng tọa độ trong tệp và chạy cục bộ trong trình duyệt.
