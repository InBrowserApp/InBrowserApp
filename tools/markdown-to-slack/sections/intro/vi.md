## Định dạng thông báo của ứng dụng Slack

Dán Markdown từ ghi chú phát hành, vấn đề hoặc báo cáo. Sao chép văn bản mrkdwn cho trường Slack API hỗ trợ định dạng này, hoặc chọn **Section JSON** để lấy một Block Kit section. Thêm đối tượng đó vào mảng `blocks` trong payload. Công cụ chạy cục bộ, không đăng tin nhắn hay mở liên kết.

Slack dùng các định dạng khác nhau ở từng nơi. Khung soạn tin có thể hiển thị nguyên văn cú pháp API. Nếu ứng dụng đã dùng [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), ứng dụng có thể nhận Markdown chuẩn trực tiếp.

## mrkdwn thay đổi những gì?

- `**Ready**` thành `*Ready*`. Tiêu đề thành dòng in đậm, chữ nghiêng dùng dấu gạch dưới và chữ gạch ngang dùng một dấu ngã ở mỗi bên.
- `[Docs](https://example.org/guide)` thành `<https://example.org/guide|Docs>`. Liên kết HTTP, HTTPS và mailto dùng cú pháp Slack. Liên kết tương đối cần URL tuyệt đối để có thể nhấp.
- Danh sách dùng dấu đầu dòng, số hoặc ký hiệu tác vụ. Bảng trở thành văn bản thuần trong khối mã. Hình ảnh dùng văn bản thay thế và liên kết. HTML thô được hiển thị dưới dạng văn bản.

Công cụ thoát các ký tự nguyên văn `&`, `<` và `>` để văn bản như `<@U123>` không trở thành lượt nhắc thủ công. Slack không có định dạng tương đương chính xác cho mọi tính năng Markdown. Hãy kiểm tra định dạng nhấn mạnh lồng nhau, ký tự định dạng nguyên văn và mã chứa dấu huyền trước khi gửi.

## Một section có thể dài bao nhiêu?

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) nhận tối đa 3.000 ký tự văn bản. Bộ đếm đo mrkdwn đã chuyển đổi, bao gồm các chuỗi thoát, trước khi mã hóa JSON. Tùy chọn JSON đặt `verbatim` thành `true` để hạn chế phân tích tự động. Xem [định dạng văn bản Slack](https://docs.slack.dev/messaging/formatting-message-text/) để biết thêm chi tiết.

Với tin nhắn dài hơn, hãy chia Markdown tại ranh giới đoạn. Dùng [công cụ chuyển Markdown thành văn bản](/vi/tools/markdown-to-text-converter/) để lấy văn bản thuần, hoặc xem nguồn trong [trình xem trước Markdown](/vi/tools/markdown-previewer/).
