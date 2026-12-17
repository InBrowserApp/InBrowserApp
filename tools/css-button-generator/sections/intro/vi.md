## Thiết kế nút cho trang

Chọn kiểu ban đầu, sau đó thay đổi chữ và màu của nút. Bộ chọn màu và các ô mã hex sáu chữ số điều chỉnh cùng màu sắc. Điều chỉnh khoảng đệm để thêm không gian bên trong viền. Ví dụ, khoảng đệm dọc 12 px và ngang 24 px tạo khoảng trống hai bên chữ gấp đôi phía trên và dưới.

Di con trỏ lên bản xem trước hoặc chuyển sang trạng thái di chuột trên màn hình cảm ứng. Nhấn Tab để đưa tiêu điểm đến nút và xem vòng tiêu điểm. Nút xem trước không được gắn hành động.

## Kiểm tra cả hai màu nền

Hai tỷ lệ so sánh chữ với nền mặc định và nền khi di chuột. Mỗi kết quả dùng ngưỡng WCAG AA cho chữ thông thường là ít nhất 4.5:1, kể cả khi bạn tăng cỡ chữ. Chữ trắng trên #2563eb đạt, nhưng trên #93c5fd không đạt.

Các phép kiểm tra này chỉ áp dụng cho nhãn. Hãy kiểm tra cả cạnh nút và vòng tiêu điểm so với nền trang của bạn. Dùng [công cụ kiểm tra độ tương phản màu](/vi/tools/color-contrast-checker/) để so sánh các cặp màu khác.

## Sử dụng HTML và CSS

Dán HTML vào nơi bạn muốn đặt nút và thêm CSS vào bảng định kiểu. Giữ tên lớp giống nhau ở cả hai nơi. Nút kế thừa họ phông chữ của trang nên vị trí ngắt dòng có thể thay đổi.

HTML dùng `type="button"` để tránh gửi biểu mẫu. Hãy kết nối nút với hành động của bạn, hoặc dùng `type="submit"` để gửi biểu mẫu. Để điều hướng, hãy dùng liên kết có `href` và cùng lớp. Giữ quy tắc `:focus-visible` để người dùng bàn phím thấy được vị trí tiêu điểm.
