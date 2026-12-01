## Chuyển GLB thành các tệp glTF riêng

Mở mô hình glTF 2.0 nhị phân có đuôi `.glb` hoặc thử mẫu có họa tiết. Chọn **Tải xuống ZIP glTF** để lưu tệp văn bản `.gltf`, bộ đệm `.bin` nếu có và các ảnh họa tiết đã trích xuất. Giải nén gói trước khi mở glTF trong trình chỉnh sửa hoặc trình xem. Giữ các tệp và thư mục họa tiết cùng nhau để mô hình tìm thấy tài nguyên.

glTF dạng tệp rời hữu ích khi bạn muốn kiểm tra JSON của cảnh, thay họa tiết hoặc chỉnh sửa và quản lý phiên bản của từng tài nguyên. Công cụ giữ nguyên cảnh, vật liệu, hoạt ảnh và các tham chiếu tới phần mở rộng. Hình học nhị phân và dữ liệu lưới đã nén giữ nguyên định dạng ban đầu. Toàn bộ quá trình diễn ra trong trình duyệt.

## Trích xuất từng ảnh họa tiết

Mục **Họa tiết đã trích xuất** liệt kê ảnh lưu bên trong GLB. Chọn **Tải xuống** cạnh ảnh để lưu riêng ảnh đó. Công cụ giữ nguyên dữ liệu ảnh và cách mã hóa gốc, gồm các tệp PNG và JPEG thông dụng cũng như định dạng do phần mở rộng hỗ trợ như WebP hoặc KTX2. Bạn vẫn có thể tải ảnh KTX2 để dùng trong trình chỉnh sửa tương thích khi trình duyệt không hiển thị được ảnh thu nhỏ.

Công cụ liệt kê riêng những họa tiết mà mô hình tham chiếu qua tệp bên ngoài. Hãy giữ các tệp đó ở đúng vị trí tương đối ban đầu so với tệp glTF đã xuất. Mô hình cũng có thể chỉ dùng màu vật liệu và không chứa ảnh.

## Mở glTF đã xuất cùng các tệp đi kèm

Mở tệp `.gltf` cùng bộ đệm `.bin` và họa tiết trong [Trình xem GLB / glTF](../gltf-viewer/), hoặc chọn thư mục đã giải nén nếu họa tiết nằm trong các thư mục con. Ví dụ, một GLB có hình học nhúng và một họa tiết PNG sẽ cho ra tài liệu glTF, bộ đệm hình học nhị phân và một tệp họa tiết. Dùng [Trình chuyển đổi glTF sang GLB](../gltf-to-glb-converter/) để đóng gói các tệp rời thành một GLB. [Định dạng tệp glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
