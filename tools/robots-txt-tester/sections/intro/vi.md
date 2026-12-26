## Googlebot có thể thu thập URL này không?

Dán các quy tắc từ `/robots.txt` của trang web, nhập URL đầy đủ hoặc đường dẫn như `/shop/item`, rồi chọn tên trình thu thập dữ liệu. Kết quả cập nhật khi bạn chỉnh sửa. Dùng số dòng để tìm quy tắc quyết định kết quả. Để tạo tệp mới, hãy mở [công cụ tạo robots.txt](../robots-txt-generator/).

Công cụ áp dụng các quy tắc đã cung cấp cho đường dẫn và chuỗi truy vấn, bỏ qua các phần phân đoạn như `#reviews`. Công cụ không kết nối tới trang web, kiểm tra phản hồi HTTP hay xác minh tệp thuộc máy chủ này. Khi sử dụng thực tế, giao thức, máy chủ và cổng phải khớp nhau.

## Quy tắc nào được ưu tiên?

Công cụ gộp các nhóm có cùng mã tác nhân người dùng, không phân biệt chữ hoa chữ thường. Nhóm `*` chỉ được dùng khi không có nhóm khớp chính xác. Hãy kiểm tra mã sản phẩm như `Googlebot` hoặc `Bingbot`, thay vì toàn bộ chuỗi tác nhân người dùng của trình duyệt. Từng trình thu thập có thể dùng bí danh hoặc nhóm dự phòng khác.

Đường dẫn phân biệt chữ hoa chữ thường. Mẫu khớp dài nhất được ưu tiên; nếu bằng nhau, `Allow` được ưu tiên. Ví dụ, `Disallow: /shop/` chặn `/shop/item`, nhưng `Allow: /shop/public/` cho phép trình thu thập truy cập `/shop/public/catalog`. `Disallow:` trống không đặt hạn chế.

Dấu sao khớp với không hoặc nhiều ký tự. Dấu đô la ở cuối đánh dấu điểm kết thúc. Vì vậy `Disallow: /*.pdf$` chặn `/guide.pdf` nhưng không khớp với `/guide.pdf?v=2`. Công cụ chấp nhận tối đa 500 KiB và đánh giá `User-agent`, `Allow` và `Disallow`. Các trường khác như `Sitemap` không quyết định quyền thu thập dữ liệu.

## Trang bị chặn vẫn có thể xuất hiện trong kết quả tìm kiếm không?

Có. Công cụ tìm kiếm có thể phát hiện URL qua các liên kết. Trình thu thập bị robots.txt chặn thường không đọc được chỉ thị `noindex` của trang. Hãy dùng xác thực cho nội dung riêng tư. Xem quy tắc so khớp trong [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) và [ví dụ của Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
