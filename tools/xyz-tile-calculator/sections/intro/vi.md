## Tìm ô XYZ từ vĩ độ và kinh độ

Nhập tọa độ độ thập phân theo thứ tự vĩ độ, kinh độ và chọn mức thu phóng. Để kiểm tra mục bộ nhớ đệm ngoại tuyến, chuyển sang thẻ ô XYZ và dán đường dẫn như `18/232798/103246.png`. Máy tính dùng Web Mercator và không yêu cầu ảnh bản đồ.

Ví dụ, `35.6590699, 139.7006793` ở Tokyo tại mức thu phóng 18 thuộc `18/232798/103246`. Đường dẫn TMS cho cùng khu vực là `18/232798/158897`. Dùng [trình xem MBTiles](/vi/tools/mbtiles-viewer/) hoặc [trình xem PMTiles](/vi/tools/pmtiles-viewer/) để kiểm tra tệp lưu trữ.

## Vì sao hàng XYZ và TMS khác nhau?

Ở mức thu phóng `z`, thế giới có `2^z` cột và số hàng tương ứng. Cột tăng về phía đông. Hàng XYZ bắt đầu ở mép bắc và tăng về phía nam. Lưới TMS Web Mercator toàn cầu đếm từ phía nam nên `TMS y = 2^z − 1 − XYZ y`.

Quadkey mã hóa đường đi qua bốn góc phần tư mỗi mức. Độ dài bằng mức thu phóng. Giữ các số 0 ở đầu. Ở mức 0 chỉ có ô `0/0/0` và quadkey trống.

## Cách đọc ranh giới

Tâm là trung điểm trong không gian phép chiếu được chuyển sang vĩ độ và kinh độ. Hộp giới hạn liệt kê độ WGS84 theo thứ tự tây, nam, đông, bắc. Để lấy tọa độ chiếu theo mét, dùng [công cụ chuyển đổi tọa độ](/vi/tools/epsg-coordinate-transformer/).

Tại cạnh bên trong, ô phía đông hoặc nam được chọn. Kinh độ −180° dùng cột đầu và +180° dùng cột cuối. Vĩ độ vượt khoảng ±85,051129° bị cắt tại mép hình vuông Web Mercator. Xem [công thức ô OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
