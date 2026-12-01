## Ghép sprite PNG thành texture atlas

Mở **Ghép sprite** và thêm từng ảnh PNG tĩnh. Các sprite có thể có kích thước khác nhau. Công cụ xếp chúng sát nhau ở kích thước pixel gốc, đồng thời giữ nguyên độ trong suốt và hướng ảnh. Đặt **Khoảng cách giữa các sprite (px)** để chừa chỗ giữa hai sprite liền kề, rồi kiểm tra bản xem trước và kích thước của atlas.

## Tách sprite sheet theo lưới hoặc tọa độ

Mở **Tách sprite sheet** và chọn atlas PNG. Nếu các ô có cùng kích thước, chọn **Lưới** rồi nhập số hàng và số cột. Nhập cả khoảng cách giữa các ô và lề ngoài có sẵn trong ảnh. Kiểm tra đường viền từng khung trong bản xem trước. Nếu các sprite có vị trí hoặc kích thước khác nhau, chọn **JSON atlas** rồi thêm tệp tọa độ tương ứng, chẳng hạn tệp do công cụ này tạo. Công cụ hỗ trợ cấu trúc JSON Hash cho sprite giữ nguyên hướng và viền.

## Lưu atlas hoặc các ảnh PNG đã tách

Chọn **Tải ZIP atlas** để lấy atlas PNG cùng tệp JSON tương ứng. Tệp JSON dùng tọa độ và kích thước pixel để game engine tương thích tìm được từng sprite theo tên. **Tải ZIP sprite** lưu mỗi khung thành một PNG, đặt tên theo JSON hoặc thứ tự đọc của lưới. Công cụ dùng sprite sheet tĩnh và xử lý ngay trong trình duyệt của bạn.
