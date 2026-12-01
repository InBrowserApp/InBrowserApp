## Chuyển STL hoặc OBJ sang GLB

Chọn tệp STL hoặc OBJ, hoặc thử một trong các mô hình mẫu. Với OBJ có họa tiết, hãy chọn cùng lúc tệp OBJ, thư viện vật liệu MTL và các ảnh họa tiết PNG, JPEG hoặc WebP. Công cụ tạo một tệp glTF 2.0 nhị phân có nhúng lưới, vật liệu được hỗ trợ và ảnh. Xoay mô hình trong bản xem trước để kiểm tra kết quả, rồi chọn **Tải xuống GLB**. Toàn bộ quá trình chuyển đổi diễn ra trên thiết bị của bạn.

Dùng GLB khi cần một tệp duy nhất cho trang web, bài trình chiếu hoặc trình xem 3D. STL thường chứa các tam giác để in 3D. OBJ còn có thể lưu nhóm có tên, tọa độ họa tiết và tham chiếu đến vật liệu. Công cụ giữ các tính năng này khi có đủ tệp đi kèm.

## Nhúng vật liệu và họa tiết OBJ

Giữ nguyên tên các tệp được tham chiếu trong OBJ và MTL. Dùng **Mở thư mục** khi ảnh họa tiết nằm trong thư mục con hoặc có nhiều ảnh trùng tên. Nếu đã mở OBJ, chọn **Thêm vật liệu và họa tiết** để đưa tệp MTL và ảnh tương ứng vào. Khi thiếu tệp đi kèm, công cụ vẫn chuyển đổi OBJ với những vật liệu tìm được.

Công cụ giữ màu khuếch tán, độ mờ đục và họa tiết màu cơ sở được hỗ trợ. Các thuộc tính bộ đổ bóng cũ và phức tạp có thể cho kết quả hiển thị khác trong trình xem glTF. Thử OBJ mẫu có họa tiết để xem cách mô hình, tệp vật liệu và ảnh được gộp thành một tệp GLB.

## Giữ đúng kích thước và hướng của mô hình

GLB dùng mét và quy ước trục Y hướng lên. STL và OBJ không quy định đơn vị chiều dài chuẩn cho tọa độ. Chọn **Đơn vị của mô hình gốc** khớp với đơn vị trong phần mềm đã xuất mô hình. Ví dụ, một STL rộng 50 đơn vị được vẽ theo milimét sẽ có chiều rộng 0,05 mét trong GLB. Mặc định STL dùng milimét với trục Z hướng lên, còn OBJ dùng mét với trục Y hướng lên.

Dùng **Trục hướng lên** nếu mô hình gốc dùng trục khác để xác định hướng lên. Mở tệp đã tải xuống trong [Trình xem GLB / glTF](../gltf-viewer/) để kiểm tra riêng. Nếu cần kiểm tra hoặc sửa lưới trước khi in, hãy dùng [Sửa lưới STL](../stl-mesh-repair/).
