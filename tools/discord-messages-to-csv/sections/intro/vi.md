## Tôi có thể xuất những tin nhắn Discord nào?

[Gói dữ liệu Discord](https://support.discord.com/hc/vi/articles/360004957991) chứa tin nhắn **do chính bạn gửi** trong cuộc trò chuyện riêng, nhóm và các kênh trên máy chủ. Hãy yêu cầu bản sao tin nhắn trong Cài đặt người dùng → Dữ liệu & Bảo mật. Gói này không có phản hồi của người khác hoặc tin nhắn bạn đã xóa, nên không thể khôi phục toàn bộ cuộc trò chuyện.

## Gộp nhiều kênh hoặc chỉ xuất một kênh

Mở ZIP để gộp các thư mục kênh. Công cụ chỉ đọc các tệp JSON chứa tin nhắn. Để xuất riêng một kênh, hãy giải nén `messages.json` từ thư mục kênh đó rồi mở riêng tệp này. Các gói cũ có `messages.csv` đã chứa tệp CSV nên công cụ không xử lý.

Giới hạn là 512 MiB mỗi ZIP, 32 MiB mỗi tệp tin nhắn, tổng 512 MiB tệp tin nhắn và 500.000 tin.

Mỗi hàng giữ nguyên thời gian gửi, ID tin nhắn, nội dung và liên kết đến tệp đính kèm. Ví dụ, tin nhắn trong `Messages/c123456789012345678/messages.json` có giá trị `123456789012345678` ở cột `channel_id`. Nếu mở riêng tệp JSON, cột này để trống vì không có thông tin thư mục. Liên kết có thể hết hạn. CSV chỉ lưu liên kết mà không tải tệp đính kèm.

## Giữ nguyên ID dài trong Excel

Chọn **Dữ liệu → Từ Văn bản/CSV** rồi đặt cả hai cột ID thành **Văn bản** trước khi tải dữ liệu. Khi mở CSV trực tiếp, Excel có thể làm tròn ID dài hơn 15 chữ số. Tệp UTF-8 dùng dấu phẩy để phân tách các trường và dấu nháy kép để giữ ngắt dòng trong tin nhắn. Ô có thể bị hiểu là công thức sẽ được thêm dấu nháy đơn ở đầu.

Lọc theo kênh trong [trình chỉnh sửa CSV](../csv-editor/). Trước khi chia sẻ một đoạn, hãy kiểm tra thông tin riêng tư trong nội dung và [xóa các cột nhạy cảm](../csv-column-redactor/) như liên kết đến tệp đính kèm.
