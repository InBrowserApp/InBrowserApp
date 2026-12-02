## Tạo giản đồ thời gian cho tín hiệu số

Chọn **Thêm tín hiệu** để thêm một hàng. Nhập tên ngắn rồi gõ dạng sóng. Mỗi ký tự ứng với một ô thời gian có độ dài bằng nhau. Đặt các tín hiệu trên những hàng riêng để so sánh thời điểm chúng thay đổi trên cùng một trục.

Chọn **Mở ví dụ** để xem các tín hiệu đồng hồ, dữ liệu và bắt tay cùng nhau. Khi đổi tên hoặc dạng sóng, bản xem trước sẽ cập nhật ngay. Dùng **Hoàn tác** để khôi phục danh sách tín hiệu trước đó sau khi xóa một hàng hoặc mở ví dụ.

## Đọc và chỉnh sửa các trạng thái của dạng sóng

- `0` biểu thị mức logic thấp, còn `1` biểu thị mức logic cao.
- `x` biểu thị trạng thái chưa xác định. Giản đồ hiển thị nó dưới dạng vùng có tô nền.
- `z` biểu thị trạng thái trở kháng cao. Giản đồ hiển thị nó bằng nét đứt.
- `.` giữ nguyên trạng thái trước trong một ô thời gian nữa. Nếu dấu chấm đứng đầu, dạng sóng bắt đầu ở trạng thái chưa xác định. Có thể dùng dấu cách để phân tách các phần của dạng sóng cho dễ đọc.

Trong ví dụ, dạng sóng của `DATA` là `x.0.1...z.`. Tín hiệu bắt đầu ở trạng thái chưa xác định trong hai ô, ở mức thấp trong hai ô tiếp theo, ở mức cao trong bốn ô nữa và kết thúc ở trạng thái trở kháng cao trong hai ô. So sánh các thay đổi này với `CLK`, tín hiệu luân phiên giữa mức thấp và mức cao sau mỗi ô. Thử sửa một ký tự để xem giản đồ thay đổi thế nào khi dời thời điểm chuyển trạng thái.

## Xuất giản đồ thời gian cho tài liệu

Chọn **Tải SVG** để lưu giản đồ dạng vectơ vào tài liệu, trang chiếu hoặc ghi chú thiết kế. Chọn **Tải WaveJSON** để lưu tên tín hiệu và chuỗi trạng thái dưới dạng JSON dùng được trong WaveDrom. Cả hai định dạng đều chỉ xuất những tín hiệu có dạng sóng hợp lệ, không rỗng và dùng cùng các ô thời gian như trong bản xem trước.
