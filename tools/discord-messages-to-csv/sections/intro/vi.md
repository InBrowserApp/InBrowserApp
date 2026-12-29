## Xuất tin nhắn Discord sang bảng tính

Trong phần **Dữ liệu và quyền riêng tư** của Discord, yêu cầu dữ liệu và chọn bao gồm Tin nhắn. Khi nhận được email từ Discord, tải tệp ZIP xuống. [Hướng dẫn gói dữ liệu Discord](https://support.discord.com/hc/vi/articles/360004957991) giải thích cách yêu cầu và cấu trúc thư mục.

Chọn ZIP để gộp các kênh, hoặc giải nén `messages.json` của một kênh và mở tại đây. Kiểm tra bản xem trước rồi tải CSV UTF-8. Công cụ đọc tệp trong trình duyệt, không đăng nhập Discord hay mở liên kết tệp đính kèm.

## Nội dung mỗi hàng CSV

Gói dữ liệu gồm tin bạn đã gửi trong máy chủ, nhóm chat và tin nhắn trực tiếp. Bạn không thể khôi phục tin đã xóa hoặc xem câu trả lời của người khác. Công cụ giữ nguyên thời gian và nội dung, kể cả xuống dòng. Liên kết tệp đính kèm chỉ là văn bản và có thể hết hạn.

Ví dụ, `Messages/c123456789012345678/messages.json` có ID kênh `123456789012345678`. JSON riêng lẻ không có thông tin thư mục nên cột ID kênh để trống. Nhập cả hai cột ID dưới dạng **văn bản** trong Excel hoặc Google Sheets để tránh làm tròn. Ô bắt đầu bằng ký tự công thức được thêm dấu nháy đơn bảo vệ.

## Giới hạn và quyền riêng tư

Hãy dùng định dạng JSON hiện tại. Các gói cũ chỉ có bản ghi CSV không được hỗ trợ. Giới hạn là 512 MiB mỗi ZIP, 32 MiB mỗi tệp tin nhắn, tổng 512 MiB tệp tin nhắn và 500.000 tin.

CSV có thể chứa hội thoại riêng tư và liên kết. Hãy kiểm tra bằng [trình sửa CSV](../csv-editor/) hoặc [ẩn cột](../csv-column-redactor/) trước khi chia sẻ.
