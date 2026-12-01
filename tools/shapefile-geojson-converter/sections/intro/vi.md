## Chuyển Shapefile sang GeoJSON

Mở ZIP Shapefile hoặc chọn các tệp thành phần tương ứng cùng lúc. `.shp` lưu hình học và `.dbf` lưu thuộc tính. Hãy kèm `.prj` để công cụ chuyển hệ tọa độ sang WGS 84, và kèm `.cpg` nếu bộ dữ liệu có tệp mã hóa văn bản thuộc tính này. Nếu không có tệp phép chiếu, tọa độ trong phạm vi kinh độ và vĩ độ được coi là WGS 84. Nếu đầu vào có nhiều lớp, hãy chọn một lớp, xem trước rồi tải GeoJSON của lớp đó.

## Chuyển GeoJSON sang ZIP Shapefile

Mở GeoJSON có tọa độ WGS 84 theo thứ tự kinh độ, vĩ độ. Tải ZIP và giải nén các tệp thành phần cùng nhau trước khi mở `.shp` trong GIS. Mỗi lớp gồm hình học, chỉ mục, bảng thuộc tính DBF, tệp phép chiếu WGS 84 và tệp mã hóa UTF-8. Nếu đầu vào có nhiều loại hình học, điểm, đường và đa giác được ghi vào các lớp riêng. Các đối tượng GeoJSON không có hình học sẽ bị bỏ qua.

## Điều gì thay đổi khi chuyển đổi?

Mỗi lớp Shapefile dùng một loại hình học và DBF giới hạn tên trường ở 10 byte. Tên dài có thể bị rút ngắn và giá trị thuộc tính GeoJSON phức tạp có thể đổi cách biểu diễn hoặc bị bỏ qua. Shapefile xuất ra dùng hình học hai chiều. Hãy giữ tệp gốc nếu cần tên trường ban đầu, giá trị lồng nhau hoặc độ cao. Mọi thao tác chuyển đổi diễn ra trong trình duyệt.
