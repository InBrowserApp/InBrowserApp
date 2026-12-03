## So sánh các phiên bản JSON Schema trước khi thay đổi API

So sánh hai phiên bản JSON Schema để tìm các thuộc tính trở thành bắt buộc, kiểu dữ liệu thay đổi và giá trị enum được thêm hoặc xóa. Dán từng lược đồ hoặc mở tệp JSON trên thiết bị. Việc so sánh diễn ra trong trình duyệt của bạn.

## Đọc các thay đổi theo vị trí

Đặt phiên bản đã phát hành vào mục **Trước** và phiên bản dự kiến vào mục **Sau**, rồi chọn **So sánh lược đồ**. Chọn **Tải ví dụ** để xem một lược đồ phản hồi API trong đó `name` trở thành bắt buộc, `id` chuyển từ `integer` sang `string` và `archived` được thêm vào enum của `status`.

Kết quả hiển thị JSON Pointer của từng từ khóa thay đổi. Ví dụ, `/properties/id/type` trỏ đến khai báo `type` của `id`. Dùng các nhóm để xem lại thuộc tính bắt buộc, kiểu dữ liệu hoặc giá trị enum, hay lọc theo một phần của JSON Pointer. Nếu chỉ đổi thứ tự các tên thuộc tính bắt buộc, tên kiểu hoặc giá trị enum, kết quả so sánh sẽ giữ nguyên.

## Xem ảnh hưởng đối với API

Công cụ so sánh các thuộc tính đã khai báo, định nghĩa có tên trong `$defs` và `definitions`, cùng lược đồ của các phần tử mảng. Kết quả cũng hiển thị thay đổi trực tiếp ở `$ref`. Để so sánh nội dung trong một tệp tham chiếu riêng, hãy so sánh trực tiếp các phiên bản của tệp đó.

Khi một thuộc tính trở thành bắt buộc, hãy kiểm tra các payload không chứa thuộc tính đó. Khi một giá trị enum bị xóa, hãy kiểm tra những ví dụ và ứng dụng khách vẫn gửi giá trị này. Báo cáo bao quát các từ khóa hiển thị. Dùng trình xác thực JSON Schema với các payload điển hình để kiểm tra tác động tổng thể của lược đồ và các quy tắc xác thực.
