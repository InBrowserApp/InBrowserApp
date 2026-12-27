## Cách chuyển lịch sử ChatGPT sang Markdown

Yêu cầu xuất dữ liệu trong ChatGPT tại **Cài đặt → Kiểm soát dữ liệu → Xuất dữ liệu**. Tải tệp lưu trữ từ email khi sẵn sàng. Mở ZIP tại đây hoặc giải nén và chọn `conversations.json`. Nếu bản xuất được chia thành các tệp như `conversations-000.json` và `conversations-001.json`, hãy chọn các tệp JSON cùng lúc.

Tìm hội thoại theo tiêu đề. Sao chép Markdown hoặc lưu một tệp **.md**. ZIP tải xuống gồm **tất cả hội thoại có thể đọc** trong các tệp đã mở, kể cả khi đang tìm kiếm. Tên mỗi tệp ghi chú có một số để các hội thoại cùng tiêu đề được lưu riêng.

## Nội dung ghi chú

Mỗi ghi chú bắt đầu bằng tiêu đề hội thoại, tiếp theo là các tiêu đề cho tin nhắn của bạn và câu trả lời của ChatGPT. Danh sách Markdown, liên kết và khối mã có hàng rào trong văn bản được giữ nguyên. Bản xem trước hiển thị văn bản thuần nên liên kết và hình ảnh nhúng không được tải tại đây. Hãy kiểm tra nội dung nhạy cảm và liên kết bên ngoài trước khi mở ghi chú trong ứng dụng khác hoặc chia sẻ.

Việc sửa câu hỏi hoặc tạo lại câu trả lời có thể tạo nhiều nhánh. Ví dụ, nếu bạn yêu cầu hai phiên bản lịch trình, ghi chú theo nhánh được chọn lúc xuất và không gộp hai phiên bản. Nếu thiếu tin nhắn đang hoạt động, bộ chuyển đổi chấp nhận một đường dẫn duy nhất không mơ hồ. Chuỗi bị đứt, hội thoại mơ hồ và hội thoại không có văn bản hiển thị được tính là bỏ qua.

## Giới hạn của bản xuất

Bộ chuyển đổi đọc văn bản của người dùng và trợ lý. Tin nhắn ẩn, lệnh gọi công cụ, tệp đính kèm và dữ liệu hình ảnh bị bỏ qua. Một số dấu trích dẫn ChatGPT có thể còn lại dưới dạng văn bản. Hãy giữ tệp lưu trữ gốc nếu cần các tệp hoặc câu trả lời khác.

Mỗi tệp JSON tối đa 64 MiB, mỗi lô tối đa 256 MiB JSON hội thoại và 10.000 hội thoại. Nếu ZIP chứa một ZIP khác, hãy dùng [trình xem tệp lưu trữ](../archive-viewer/) để tìm tệp hội thoại trước. Để in ghi chú đã lưu, hãy mở bằng [công cụ chuyển Markdown sang PDF](../markdown-to-pdf-converter/).
