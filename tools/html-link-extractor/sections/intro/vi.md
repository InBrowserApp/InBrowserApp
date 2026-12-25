## Cách trích xuất liên kết từ HTML

Dán mã nguồn bài viết, trình đơn điều hướng hoặc mẫu email, hoặc mở tệp HTML UTF-8 tối đa 2 MiB. Công cụ liệt kê liên kết theo thứ tự tài liệu, kể cả liên kết trùng. Công cụ đọc mã đánh dấu trên thiết bị mà không tải hình ảnh, chạy tập lệnh hay mở liên kết.

Chọn **Sao chép URL** để sao chép mỗi đích trên một dòng. Chọn **Tải CSV** để xem đích, văn bản liên kết và giá trị `rel` cùng nhau trong bảng tính. Liên kết lặp giúp so sánh các nhãn dùng cho cùng một đích.

## Chuyển liên kết tương đối thành URL đầy đủ

Ví dụ, dán liên kết sau và nhập `https://example.org/docs/start` làm URL trang gốc.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Đích là `https://example.org/prices`, văn bản liên kết là `Pricing` và quan hệ là `nofollow`. Nếu `<base href>` đầu tiên trong HTML hợp lệ, giá trị đó sẽ được ưu tiên. Nếu không có địa chỉ cơ sở, liên kết tương đối được giữ nguyên.

## Những liên kết nào được đưa vào?

Công cụ đọc giá trị `href` không rỗng trên `<a>` và `<area>`. Công cụ bao gồm liên kết web, đoạn tham chiếu, email và điện thoại; bỏ qua các lược đồ khác như `javascript:` và `data:`. Liên kết hình ảnh có thể dùng văn bản thay thế. Nhãn lấy từ mã nguồn và có thể khác trang được kết xuất.

Liên kết chỉ do tập lệnh tạo ra không có trong HTML tĩnh. Với văn bản thuần hoặc Markdown, hãy dùng [Trích xuất URL từ văn bản](/vi/tools/url-extractor/). Để đọc các đoạn xung quanh, dùng [Công cụ chuyển HTML thành văn bản](/vi/tools/html-to-text-converter/).
