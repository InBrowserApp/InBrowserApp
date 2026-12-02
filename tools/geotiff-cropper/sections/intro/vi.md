## Cắt GeoTIFF theo phạm vi địa lý

Mở tệp GeoTIFF (`.tif` hoặc `.tiff`) và kéo một hình chữ nhật trên bản xem trước raster. Nếu đã biết phạm vi cần lấy, hãy nhập tọa độ phía tây, nam, đông và bắc. Kiểm tra phạm vi đầu ra và kích thước tính bằng pixel, rồi tải GeoTIFF đã cắt xuống. Dùng ví dụ để thử với một raster độ cao nhỏ.

## Nhập tọa độ theo hệ quy chiếu của raster

Dùng hệ quy chiếu tọa độ hiển thị phía trên phạm vi cắt. Trong hệ tọa độ địa lý như EPSG:4326, X là kinh độ và Y là vĩ độ, đều tính bằng độ. Với raster dùng phép chiếu UTM, X và Y lần lượt là tọa độ đông và tọa độ bắc, tính bằng mét. Công cụ giới hạn vùng cắt trong phạm vi raster và giữ trọn các pixel chồng lấn với hình chữ nhật. Phạm vi đầu ra hiển thị theo ranh giới thực tế của các pixel này.

## Giữ dữ liệu raster gốc

Tệp đã cắt giữ nguyên hệ tọa độ, độ phân giải pixel, các kênh và giá trị NoData của tệp gốc. Tệp được nén không mất dữ liệu và có thể mở trong QGIS hoặc phần mềm GIS khác. Công cụ xử lý GeoTIFF có hướng bắc ở phía trên và có hệ tọa độ được nhúng. Quá trình xử lý diễn ra ngay trong trình duyệt.
