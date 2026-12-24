## Chuyển mảng JSON thành bảng Markdown

Dán mảng đối tượng hoặc mở tệp JSON UTF-8. Mỗi đối tượng thành một hàng; các trường xuất hiện sau trong mảng cũng có cột. Kiểm tra bản xem trước rồi sao chép Markdown vào README, issue hoặc pull request trên GitHub. Bạn cũng có thể tải tệp `.md`.

Ví dụ `[{"name":"Maya","score":0},{"name":"Leo"}]` tạo hai hàng với cột `name` và `score`. Điểm của Maya là `0`; ô của Leo trống vì thiếu trường. `null` tường minh hiện thành văn bản `null`. ID số lớn giữ nguyên các chữ số.

## Trường lồng nhau và mảng

Khi bật mở rộng, `{"contact":{"city":"Oslo"}}` tạo cột `contact.city`. Dấu chấm trong khóa thực được đánh dấu bằng dấu gạch chéo ngược để phân biệt với đường dẫn lồng. Tắt mở rộng để giữ đối tượng dưới dạng JSON gọn. Mảng luôn nằm trong một ô.

Nếu phản hồi bọc bản ghi trong trường như `data`, chỉ sao chép mảng đó. Dùng [công cụ định dạng JSON](/vi/tools/json-formatter/) để xem cấu trúc trước.

## Ký tự Markdown được xử lý thế nào?

Công cụ thoát dấu gạch đứng và ký tự định dạng để giá trị như `A|B` nằm trong một ô. Xuống dòng trong chuỗi thành `<br>`. Bản xem trước hiển thị dữ liệu; chi tiết kết xuất như liên kết tự động tùy nơi nhận. Dùng [trình chỉnh sửa bảng Markdown](/vi/tools/markdown-table-editor/) để đổi căn chỉnh hoặc sửa ô.

Xử lý diễn ra trong trình duyệt. Đầu vào tối đa 64 KiB, 50 cột và 2.000 ô dữ liệu, kể cả ô trống.
