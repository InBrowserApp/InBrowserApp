## Cách chuyển dữ liệu xuất từ DeepSeek sang Markdown

Mở tệp ZIP xuất từ DeepSeek. Bạn cũng có thể mở từng tệp JSON. Với tệp nén theo định dạng mới, hãy chọn một hội thoại trong thư mục `chat_sessions`. Tệp `chat_session_index.json` chỉ chứa danh sách hội thoại, không có nội dung tin nhắn. Với dữ liệu xuất theo định dạng cũ, hãy chọn `conversations.json`.

Tìm theo tiêu đề và chọn một hội thoại để xem trước nội dung Markdown dưới dạng văn bản thuần túy. Bạn có thể sao chép nội dung hoặc lưu thành một tệp .md. Ngay cả khi đang tìm kiếm, nút tải ZIP vẫn tải về tất cả hội thoại đọc được. Tên tệp được đánh số để phân biệt các ghi chú trùng tiêu đề.

## Ghi chú sẽ có những câu trả lời nào?

Ghi chú bắt đầu bằng tiêu đề hội thoại, sau đó dùng các đề mục để phân biệt câu hỏi của bạn và câu trả lời của DeepSeek. Danh sách và các ký hiệu mở, đóng khối mã trong văn bản gốc được giữ nguyên. Quá trình suy luận, kết quả tìm kiếm trên web, lệnh gọi công cụ và tệp đính kèm được bỏ qua.

Ví dụ, nếu bạn yêu cầu hai phiên bản của một kế hoạch du lịch, ghi chú chỉ chứa nhánh được chọn trong dữ liệu đã xuất. Công cụ bắt đầu từ `current_message_id` hoặc `current_node` rồi lần ngược theo các liên kết đến nút cha. Nếu không có thông tin về nhánh đã chọn, công cụ chỉ chuyển đổi khi xác định được một đường dẫn duy nhất. Các hội thoại có chuỗi tin nhắn không rõ ràng, bị đứt đoạn hoặc không có văn bản đọc được sẽ bị bỏ qua. Hãy giữ tệp nén gốc để xem lại các phiên bản trả lời khác và các tệp đi kèm.

## Giới hạn và quyền riêng tư

Toàn bộ dữ liệu được xử lý trong trình duyệt. Mỗi tệp JSON có dung lượng tối đa 64 MiB, tổng dung lượng JSON không quá 256 MiB và tổng số hội thoại không quá 10.000. Nếu có tệp nén khác bên trong ZIP, hãy dùng [trình xem tệp nén](../archive-viewer/) để tìm tệp hội thoại.

Bản xem trước không tải hình ảnh từ xa hoặc nội dung của liên kết. Hãy kiểm tra thông tin nhạy cảm và các tham chiếu bên ngoài trước khi chia sẻ ghi chú hoặc mở bằng ứng dụng khác. Để tạo bản in, hãy dùng [trình chuyển đổi Markdown sang PDF](../markdown-to-pdf-converter/).
