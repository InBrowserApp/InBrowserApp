## Cách xuất bảng Trello sang CSV

Mở menu bảng trong Trello, chọn **In, xuất và chia sẻ**, rồi xuất JSON. Lưu tệp và mở tại đây, kiểm tra bản xem trước rồi tải CSV. Nếu có ZIP của Không gian làm việc, hãy giải nén tệp JSON của một bảng trước.

[Hướng dẫn xuất của Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) cho biết thành viên bảng có thể xuất JSON. Tính năng xuất CSV tích hợp của Trello yêu cầu Không gian làm việc Premium. Công cụ này đọc tệp trên thiết bị mà không kết nối tài khoản.

## Nội dung mỗi hàng

Mỗi hàng là một thẻ theo thứ tự tệp. Ví dụ thẻ trong danh sách Review được giao cho Ana và Sam vẫn nằm trên một hàng. Tên thành viên nằm trong cùng một ô, cách nhau bằng dấu chấm phẩy. Danh sách và thành viên được ghép theo ID. ID không khớp vẫn hiển thị. Nhãn không có tên dùng màu nếu có.

CSV dùng tiêu đề cột tiếng Anh. Tệp gồm mô tả, ID thẻ, liên kết, ngày bắt đầu và đến hạn, trạng thái hoàn thành hạn và hoạt động gần nhất. Ngày giữ múi giờ gốc. Thẻ đã lưu trữ cũng được đưa vào. Lọc `Card archived` và `List archived` riêng để loại thẻ đã lưu trữ và thẻ trong danh sách đã lưu trữ.

## Trước khi chia sẻ bảng tính

Thẻ không có tên hợp lệ sẽ bị bỏ qua. Bình luận, tệp đính kèm, trường tùy chỉnh và mục danh sách kiểm tra không được đưa vào. CSV dùng để báo cáo và không thể khôi phục bảng. Văn bản có thể bị hiểu là công thức bảng tính được thêm dấu nháy đơn ở đầu.

Kiểm tra mô tả riêng tư và tên thành viên trong [trình sửa CSV](../csv-editor/) hoặc [xóa cột nhạy cảm](../csv-column-redactor/) trước khi chia sẻ. Để tạo sổ làm việc Excel, hãy [chuyển CSV sang XLSX](../csv-to-xlsx-converter/).
