## Xuất nhật ký xem YouTube sang Excel

Trong Google Takeout, chọn “YouTube và YouTube Music” và đưa lịch sử vào bản xuất. Chọn JSON nếu muốn dấu thời gian dễ sắp xếp hơn. Tải và giải nén tệp lưu trữ, rồi chọn `watch-history.json` hoặc `watch-history.html` trong thư mục lịch sử. Tên tệp có thể đã được dịch. Hãy dùng nhật ký xem, không phải lịch sử tìm kiếm.

Kiểm tra bản xem trước rồi tải CSV. Nhập vào Excel với mã hóa UTF-8 và dấu phẩy phân cách. Đặt cột ID và thời gian thành văn bản để giữ nguyên giá trị. Nếu cần sổ làm việc Excel, dùng [chuyển CSV sang XLSX](../csv-to-xlsx-converter/).

## Mỗi hàng thể hiện điều gì?

Mỗi mục có liên kết video YouTube được nhận diện tạo một hàng theo thứ tự trong tệp. Nếu xem một video ba lần, bạn có ba hàng. Nhóm theo `video_id` để đếm lượt xem lại hoặc theo `channel` để xem kênh nào xuất hiện thường xuyên nhất. Một mục lịch sử không cho biết bạn đã xem bao lâu.

- `watched_at` giữ thời gian đã xuất. JSON thường có dấu thời gian UTC, còn HTML có thể hiển thị ngày địa phương và múi giờ.
- `video` giữ tiêu đề được liên kết trong HTML hoặc văn bản hoạt động đã ghi trong JSON, có thể chứa từ như “Đã xem”. `video_url` giữ liên kết.
- `channel` và `channel_url` để trống khi thiếu. Những mục không có liên kết video dùng được, kể cả một số video đã xóa, sẽ bị bỏ qua.

## Trước khi chia sẻ CSV

Công cụ xử lý trên thiết bị và không mở liên kết. Các giá trị có thể là công thức bảng tính được thêm dấu nháy đơn ở đầu (`video_id = '-abcdefghij`). Tiêu đề và liên kết vẫn có thể tiết lộ sở thích riêng tư. Hãy kiểm tra tệp trong [trình chỉnh sửa CSV](../csv-editor/) trước khi chia sẻ.
