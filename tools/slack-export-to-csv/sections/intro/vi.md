## Gộp các kênh Slack vào một bảng tính

Mở ZIP xuất từ không gian làm việc Slack để gộp các tệp JSON hàng ngày như `general/2024-01-01.json`. Thư mục xác định cuộc trò chuyện. Thư mục tin nhắn trực tiếp có thể hiển thị ID. Chỉ những cuộc trò chuyện có trong bản xuất mới khả dụng.

Bạn cũng có thể chọn các tệp JSON hàng ngày cùng lúc. Thêm `users.json` hoặc `org_users.json` từ cùng không gian làm việc để tra tên người gửi. Khi không có thư mục, cột kênh dùng ID kênh trong tin nhắn nếu có, nếu không sẽ để trống. Nếu không có hồ sơ khớp, hãy kiểm tra ID người gửi.

## Tìm câu trả lời trong luồng

Mỗi hàng đại diện cho một tin nhắn. Lọc theo kênh và so sánh `thread_ts` của câu trả lời với `ts` của tin nhắn gốc. Ví dụ câu trả lời có `thread_ts` là `1704067200.000100` thuộc tin nhắn có dấu thời gian đó trong cùng kênh. Nhập cả hai cột dưới dạng văn bản trong Excel để giữ mọi chữ số. Cột thời gian dễ đọc dùng UTC.

CSV giữ văn bản đã xuất, bao gồm mã nhắc đến của Slack, và tên tệp khi có. Bài đăng bot và chia sẻ tệp cũng được đưa vào. Sự kiện quản trị, bản ghi sửa và xóa, loại phụ không hỗ trợ và mục sai định dạng được tính là bỏ qua. Bố cục phong phú và biểu cảm không được dựng lại. Các hàng theo thứ tự tệp. Tệp chồng lặp có thể làm tin nhắn lặp lại.

## Trước khi chia sẻ CSV

Việc chuyển đổi diễn ra trên thiết bị. Liên kết và tệp đính kèm không được mở. CSV UTF-8 thêm dấu nháy đơn trước nội dung có thể là công thức bảng tính. Kiểm tra thông tin riêng tư trong tin nhắn và dùng [công cụ che cột CSV](../csv-column-redactor/) để xóa thông tin định danh. Với cấu trúc JSON khác, hãy thử [công cụ chuyển JSON sang CSV](../json-to-csv-converter/).
