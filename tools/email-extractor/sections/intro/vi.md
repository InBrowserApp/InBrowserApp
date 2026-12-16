## Cách trích xuất địa chỉ email từ văn bản

Dán dòng người nhận trong thư, ghi chú cuộc họp hoặc các ô từ bảng tính. Danh sách cập nhật khi bạn nhập; tên, dấu ngoặc nhọn và dấu câu xung quanh được loại bỏ. Sao chép địa chỉ hoặc tải tệp văn bản thuần, mỗi dòng một địa chỉ.

Ví dụ, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` có ba kết quả khớp. Khi bật **Xóa bản trùng**, danh sách còn hai địa chỉ theo thứ tự ban đầu.

- `Ana@example.org`
- `sam+team@events.example.com`

## Những địa chỉ nào được coi là trùng?

Tên miền không phân biệt chữ hoa chữ thường, nên cách viết đầu tiên của `Ana@example.org` được giữ lại. Phần trước dấu @ có thể phân biệt chữ hoa chữ thường. Công cụ giữ riêng `Ana@example.org`, `ana@example.org` và `Ana+work@example.org`. Công cụ không áp dụng quy tắc riêng của nhà cung cấp về dấu chấm hoặc thẻ dấu cộng. Tắt xóa bản trùng để giữ mọi lần xuất hiện.

## Công cụ nhận diện những gì?

Công cụ tìm các địa chỉ email ASCII thông dụng có tên miền chứa dấu chấm, bao gồm tên miền phụ và thẻ dấu cộng. Phần cục bộ trong dấu ngoặc kép, địa chỉ không phải ASCII và dạng viết che như `name [at] example.com` không được hỗ trợ. Hãy kiểm tra danh sách trước khi dùng, nhất là khi nguồn có mã hoặc URL.

Văn bản ở lại trong trình duyệt. Công cụ không mở liên kết hay kết nối máy chủ thư. Việc tìm thấy địa chỉ không chứng minh hộp thư tồn tại. Dùng [công cụ xác thực email](/vi/tools/email-validator/) để kiểm tra cú pháp một địa chỉ.
