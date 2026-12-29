## Cách chuyển bản xuất Claude sang Markdown

Trong Claude trên web hoặc máy tính, mở **Settings → Privacy** và yêu cầu xuất dữ liệu. Khi sẵn sàng, tải ZIP từ email. Mở ZIP tại đây hoặc giải nén và chỉ chọn `conversations.json`. Nhật ký phiên Claude Code và liên kết trò chuyện được chia sẻ có định dạng khác.

Nếu bạn chỉ nhận được `manifest.json`, hãy tải các tệp ZIP theo liên kết trong đó. Mở từng tệp ZIP và giải nén từng bộ ghi chú vào thư mục riêng để tránh ghi đè các tệp trùng tên.

Tìm theo tiêu đề, chọn cuộc trò chuyện rồi sao chép Markdown hoặc lưu một tệp **.md**. ZIP tải xuống chứa tất cả cuộc trò chuyện đọc được, kể cả khi đang tìm kiếm. Tên tệp đánh số giúp phân biệt các cuộc trò chuyện trùng tiêu đề. Để dùng ghi chú trong Obsidian, giải nén ZIP vào một thư mục trong kho của bạn.

## Mỗi ghi chú có những gì?

Cuộc trò chuyện tên “Garden plan” bắt đầu bằng `# Garden plan`. Tin nhắn của bạn và câu trả lời của Claude nằm dưới các tiêu đề riêng theo thứ tự lưu trong bản xuất. Danh sách, ngắt dòng và khối mã có dấu phân cách trong tin nhắn được giữ nguyên. Nếu bản xuất chứa nhiều phiên bản câu trả lời, chúng có thể xuất hiện cùng nhau. Công cụ không dựng lại nhánh đã chọn.

Khối văn bản được ưu tiên hơn trường văn bản thuần cũ để tránh lặp câu trả lời. Các cuộc trò chuyện không có tin nhắn đọc được sẽ bị bỏ qua. Hãy lưu riêng các tệp bạn đã tải lên Claude. Cả bản xuất dữ liệu lẫn ghi chú Markdown đều không chứa các tệp gốc này.

## Quyền riêng tư và giới hạn tệp

Việc xử lý diễn ra trong trình duyệt này. Bản xem trước hiển thị Markdown dưới dạng văn bản thuần và không tải hình ảnh được liên kết. Ứng dụng khác có thể mở liên kết bên ngoài hoặc hiển thị HTML nhúng. Kiểm tra thông tin riêng tư và liên kết trước khi nhập hoặc chia sẻ ghi chú.

Giới hạn là **64 MiB cho JSON sau giải nén** và **10.000 cuộc trò chuyện**. Dùng [trình xem tệp lưu trữ](../archive-viewer/) để tìm JSON nếu cần. Với bản xuất OpenAI, dùng [ChatGPT sang Markdown](../chatgpt-to-markdown/). Để in ghi chú đã lưu, thử [Markdown sang PDF](../markdown-to-pdf-converter/).
