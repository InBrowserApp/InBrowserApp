## Cách xuất bài viết WordPress sang Markdown

Trong bảng điều khiển WordPress, mở “Công cụ → Xuất dữ liệu”. Chọn “Tất cả nội dung”, “Bài viết” hoặc “Trang” rồi tải tệp xuất xuống. WordPress gọi định dạng XML này là WXR (WordPress eXtended RSS). Nếu nhận được tệp ZIP, hãy giải nén trước rồi mở từng tệp XML. Với trang web lớn, hãy xuất bài viết theo từng khoảng ngày.

Tìm theo tiêu đề để xem trước mã nguồn Markdown của bài viết hoặc trang. Bạn có thể sao chép mã nguồn, tải riêng một tệp `.md` hoặc lưu tất cả tệp đã chuyển đổi trong một tệp ZIP. Tìm kiếm chỉ lọc danh sách xem trước.

## Mỗi tệp chứa những gì?

Phần siêu dữ liệu YAML ở đầu tệp lưu tiêu đề, loại nội dung, slug gốc, ngày xuất bản, danh mục và thẻ nếu có. Ví dụ, bài viết có slug `river-walk` có thể được lưu thành `1-river-walk.md`. Số ở đầu tên tệp giúp phân biệt các mục trùng slug.

Công cụ chuyển đổi các tiêu đề, danh sách, phần văn bản được nhấn mạnh, liên kết và mã trong nội dung đã lưu. Ví dụ, `<h2>Lộ trình</h2>` trở thành `## Lộ trình`. Hãy tự kiểm tra mã rút gọn, khối tùy chỉnh, bảng và nội dung nhúng. Công cụ không thể chạy plugin WordPress hoặc tái tạo giao diện của trang web.

## Những gì không được đưa vào tệp ZIP?

Tệp ZIP chỉ chứa bài viết và trang đã xuất bản mà không có mật khẩu bảo vệ. Bản nháp, bài viết riêng tư, tệp đính kèm và loại bài viết tùy chỉnh được tính vào số mục đã bỏ qua. Bình luận, mật khẩu và trường tùy chỉnh không được ghi vào tệp.

Liên kết hình ảnh vẫn trỏ đến vị trí ban đầu. Hãy sao lưu riêng các tệp đa phương tiện trước khi đóng trang web. Kiểm tra Markdown và các liên kết trước khi xuất bản hoặc mở bằng trình hiển thị có tải hình ảnh từ xa. Sau khi di chuyển tệp, hãy dùng [trình kiểm tra liên kết cục bộ trong Markdown](/vi/tools/markdown-local-link-checker/). Nếu chỉ cần chuyển một đoạn HTML, hãy dùng [trình chuyển HTML sang Markdown](/vi/tools/html-to-markdown-converter/).
