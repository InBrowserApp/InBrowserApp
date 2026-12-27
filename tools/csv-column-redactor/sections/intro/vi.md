## Cách xử lý cột trong tệp CSV

Mở tệp UTF-8 hoặc dán các ô từ bảng tính. Hàng đầu tiên phải có tên cột không trùng nhau. Kiểm tra dấu phân cách tạo ra các cột mong muốn trước khi chọn nội dung cần ẩn. Quá trình xử lý diễn ra trong thẻ trình duyệt này.

- **Giữ** giữ lại cột và các giá trị của cột.
- **Xóa** xóa toàn bộ cột cùng tiêu đề.
- **Che** thay mỗi giá trị không rỗng bằng `***`. Các trường rỗng vẫn để trống.
- **Thay bằng ID** gán ID theo thứ tự cho mỗi giá trị không rỗng khác nhau trong từng cột. Việc so khớp chính xác cả chữ hoa, chữ thường và khoảng trắng.

## Chia sẻ mẫu không có tên khách hàng

Giả sử cột đầu tiên ghi `Mina`, `Leo` và `Mina` cho ba đơn hàng. Thay cột đó bằng ID để nhận `ID-1-1`, `ID-1-2` và `ID-1-1`. Xóa cột email và giữ lại số tiền đơn hàng. Người nhận có thể nhóm đơn hàng thứ nhất và thứ ba mà không thấy tên khách hàng.

ID được gán riêng cho từng cột theo thứ tự xuất hiện đầu tiên. ID có thể thay đổi khi bạn sắp xếp lại các hàng. Đừng dùng chúng để đối chiếu khách hàng giữa các lần xuất khác nhau.

## Kiểm tra kết quả trước khi chia sẻ

Thay mã định danh là giả danh hóa, không phải ẩn danh hóa. Ngày hoặc địa điểm bất thường, văn bản tự do hay các mẫu lặp lại vẫn có thể tiết lộ danh tính. Công cụ này không tự động phát hiện dữ liệu cá nhân. Hãy kiểm tra tiêu đề, mọi cột được giữ lại và toàn bộ tệp đã xuất. Dùng [công cụ che văn bản](../text-redactor/) cho các cụm từ nhạy cảm trong ghi chú.

Sao chép kết quả dưới dạng văn bản phân cách bằng tab để dùng trong bảng tính hoặc tải tệp CSV UTF-8. Khi xuất, dấu nháy đơn được thêm trước các giá trị có thể là công thức. Các dòng nguồn hoàn toàn trống sẽ bị bỏ qua. Dùng [trình chỉnh sửa CSV](../csv-editor/) để sửa từng ô.
