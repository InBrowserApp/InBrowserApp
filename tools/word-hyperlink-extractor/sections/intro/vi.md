## Cách trích xuất siêu liên kết từ tài liệu Word

Chọn tệp `.docx` không mã hóa tối đa 32 MiB. Tìm tên miền, cụm từ hoặc phần tài liệu. Sao chép một đích, mọi đích phù hợp mỗi dòng một đích hoặc tải các hàng phù hợp dưới dạng CSV. Tệp gốc không thay đổi.

Ví dụ hợp đồng hiển thị **Xem điều khoản** nhưng đích thực là `https://example.org/terms`. Tìm `example.org` để kiểm tra mọi tham chiếu trước khi xuất bản. Liên kết lặp vẫn tách riêng để tìm từng vị trí.

## Tìm liên kết trong Word

Phần tài liệu là tên tệp nội bộ. Nội dung chính thường nằm trong `word/document.xml`. Đầu trang như `word/header1.xml` chỉ được đọc một lần dù xuất hiện trên nhiều trang. Số đoạn bắt đầu từ 1 trong mỗi phần, bao gồm đoạn trống và ô bảng. Đây là cấu trúc được lưu, không phải số trang in.

## Những liên kết nào được bao gồm?

Công cụ đọc siêu liên kết Word tiêu chuẩn trong nội dung chính, bảng, đầu trang, chân trang, chú thích cuối trang và chú thích cuối tài liệu. Đích như `#Appendix` trỏ đến dấu trang trong cùng tài liệu. Liên kết email giữ tiền tố `mailto:` và đường dẫn tương đối vẫn là tương đối.

Không bao gồm URL văn bản thường, mã trường, liên kết gắn trực tiếp vào hình ảnh hoặc hình dạng và văn bản đã xóa. Với địa chỉ web hiển thị, dán văn bản vào [công cụ trích xuất URL](/vi/tools/url-extractor/). Với ghi chú đánh giá, dùng [công cụ trích xuất bình luận Word](/vi/tools/word-comment-extractor/).

Trình duyệt không truy cập hay xác thực đích; hãy kiểm tra trước khi dùng. Xuất CSV có thể thêm dấu nháy đơn để ngăn công thức bảng tính chạy. Sao chép đích trực tiếp để giữ văn bản gốc.
