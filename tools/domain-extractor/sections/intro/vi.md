## Trích xuất tên miền từ một cột URL

Dán mỗi địa chỉ web trên một dòng từ bảng tính, danh sách dấu trang hoặc báo cáo. Công cụ loại bỏ giao thức, thông tin đăng nhập, cổng, đường dẫn, truy vấn và phân đoạn. Lần xuất hiện đầu tiên của mỗi tên miền được giữ theo thứ tự ban đầu. Sao chép kết quả vào cột mới hoặc tải xuống dưới dạng tệp văn bản thuần túy.

Ví dụ, `https://shop.example.co.uk/cart?id=42` và `www.example.co.uk` cho một kết quả là `example.co.uk`. Giữ tên miền phụ để nhận hai tên máy chủ: `shop.example.co.uk` và `www.example.co.uk`. Tắt loại bỏ trùng lặp để giữ các kết quả lặp lại.

## Thế nào là tên miền?

Kết quả mặc định là tên miền có thể đăng ký, đôi khi được gọi là tên miền gốc. Nó gồm hậu tố công khai và một nhãn ở bên trái. Nếu chỉ lấy hai phần cuối của tên máy chủ, mọi trang dùng hậu tố đó đều cho kết quả `co.uk`.

Public Suffix List được tích hợp cũng chứa các hậu tố riêng tư. Ví dụ, `alice.github.io` và `bob.github.io` vẫn là hai trang riêng biệt. Kết quả dùng chữ thường. Tên quốc tế sử dụng [Punycode](/vi/tools/unicode-punycode-converter/) ASCII, nên `bücher.de` trở thành `xn--bcher-kva.de`.

## Tại sao số kết quả ít hơn số dòng đầu vào?

Công cụ chấp nhận liên kết HTTP và HTTPS, địa chỉ bắt đầu bằng `//` và tên máy chủ không có giao thức, có thể kèm đường dẫn. Dòng trống, địa chỉ email, địa chỉ IP, tên máy chủ không hợp lệ, hậu tố không có tên trang và hậu tố không có trong danh sách tích hợp sẽ bị bỏ qua. Dòng bị bỏ qua không để lại ô trống, kể cả khi tắt loại bỏ trùng lặp. Việc xử lý diễn ra trong trình duyệt và không kiểm tra sự tồn tại của trang web.

Với liên kết nằm trong đoạn văn, hãy [trích xuất URL từ văn bản](/vi/tools/url-extractor/) trước. Với mã nguồn trang, hãy dùng [công cụ trích xuất liên kết HTML](/vi/tools/html-link-extractor/).
