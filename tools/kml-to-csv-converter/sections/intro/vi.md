## Cách chuyển tọa độ Google Earth sang CSV

Mở tệp KML hoặc KMZ và kiểm tra các hàng đầu tiên. Mỗi tọa độ có một hàng riêng. Nếu tệp có nhiều loại, chọn Điểm để chỉ xuất các ghim, hoặc Đường đi để liệt kê các đỉnh dọc tuyến. Tải CSV rồi mở trong Excel hoặc bảng tính khác. Để kiểm tra trực quan, dùng [trình xem KML và KMZ](../kml-viewer/).

KML ghi kinh độ trước. Ví dụ, `-122.4,37.8,12` trở thành vĩ độ `37.8`, kinh độ `-122.4` và độ cao `12` mét. Độ cao thiếu được để trống. Giá trị được sao chép như đã ghi, không điều chỉnh theo địa hình hay chế độ độ cao.

## Tại sao một địa điểm xuất hiện nhiều lần?

Một đường đi có mười đỉnh tạo ra mười hàng. CSV giữ tên và đường dẫn thư mục cùng mỗi tọa độ. Các cột `placemark`, `part` và `vertex` bắt đầu từ 1 để bạn khôi phục thứ tự ban đầu ngay cả khi tên trùng nhau. Đa giác dùng vòng 0 cho biên ngoài và vòng 1, 2, v.v. cho các lỗ. Tọa độ đóng vòng được giữ lại nếu có. Thời gian tuyến được ghép với tọa độ theo vị trí.

CSV UTF-8 dùng dấu phẩy và tên cột tiếng Anh cố định. Văn bản có thể bắt đầu công thức bảng tính được thêm dấu nháy đơn ở đầu. Tọa độ âm vẫn là số. Để vẽ lại các hàng, mở CSV trong [bản đồ tọa độ](../csv-excel-coordinate-map/).

## Dữ liệu nào được bao gồm?

Việc chuyển đổi chạy trong trình duyệt. Với KMZ, công cụ đọc tài liệu KML chính, ưu tiên `doc.kml` ở thư mục gốc của tệp nén. Công cụ không theo các liên kết mạng. Kiểu, hình ảnh, mô tả và thuộc tính tùy chỉnh bị bỏ qua. Để giữ hình học dưới dạng đối tượng bản đồ, hãy thử [chuyển KML sang GeoJSON](../kml-geojson-converter/).

Tài liệu KML chính có thể tối đa 8 MiB và 100.000 tọa độ. Tên, đường dẫn thư mục và thời gian lặp lại được giới hạn tổng cộng 8 triệu ký tự. Với bản đồ lớn hơn, hãy xuất từng thư mục từ Google Earth.
