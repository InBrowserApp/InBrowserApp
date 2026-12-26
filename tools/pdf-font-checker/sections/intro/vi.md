## Cách kiểm tra phông chữ đã được nhúng vào PDF hay chưa

Chọn PDF để xem tài nguyên phông chữ. Hãy kiểm tra các mục **Chưa nhúng** trước. Nếu nhà in yêu cầu nhúng phông, hãy mở tài liệu gốc, chọn phông cho phép nhúng và xuất lại PDF với tùy chọn nhúng phông được bật. Kiểm tra tệp mới trước khi gửi.

Tìm theo tên phông để thu hẹp báo cáo. Khi sao chép, tất cả kết quả phù hợp đều được đưa vào, kể cả những mục ngoài danh sách đang hiển thị. Số trang bắt đầu từ 1 và tính cả trang bìa. Các tài nguyên phông khác nhau có thể cùng tên nhưng khác trạng thái nhúng.

## Chi tiết phông chữ có nghĩa là gì?

- **Đã nhúng** nghĩa là PDF chứa luồng chương trình phông hoặc định nghĩa ký hình của phông Type 3. Điều này không đảm bảo mọi ký hình đều hoạt động. Ngay cả phông chuẩn như Helvetica cũng có thể phải dùng phông thay thế khi chưa được nhúng.
- **Tiền tố tập con** như `ABCDEF+` trong `ABCDEF+MyFont` cho thấy công cụ xuất có thể chỉ đưa vào một số ký hình. Tập con vẫn có thể được nhúng. Chỉ dựa vào tên không thể xác định những ký hình nào có mặt.
- **ToUnicode** cho biết có bảng ánh xạ tường minh từ mã ký tự sang văn bản Unicode. Nếu không có bảng này, việc sao chép vẫn có thể hoạt động nhờ các bảng mã khác. Hãy thử [trích xuất văn bản](../pdf-text-extractor/) để kiểm tra kết quả.

## Vì sao danh sách có thể khác trang in?

Công cụ theo dõi tài nguyên trang và các Form XObject lồng nhau. Tài nguyên dùng chung có thể được liệt kê trên những trang không hề vẽ tài nguyên đó. Công cụ không tìm trong phần hiển thị chú thích hoặc mẫu tô. Trang quét và chữ đã chuyển thành đường viền có thể hoàn toàn không có tài nguyên phông.

Dùng [công cụ kiểm tra lề tràn PDF](../pdf-bleed-checker/) để kiểm tra kích thước cắt hoặc [xác thực PDF/A](../validate-pdfa/) để kiểm tra yêu cầu lưu trữ. Chỉ riêng danh sách phông không thể xác nhận tệp đã sẵn sàng in hoặc tuân thủ tiêu chuẩn.
