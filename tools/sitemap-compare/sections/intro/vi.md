## Kiểm tra thay đổi trong sitemap

So sánh sitemap XML trước và sau khi thiết kế lại website, di chuyển CMS hoặc thay đổi công cụ tạo sitemap. Tìm URL mới, phát hiện các trang không còn trong danh sách và xem địa chỉ nào xuất hiện nhiều lần trong một trong hai tệp. Trình duyệt so sánh trực tiếp các tệp hoặc nội dung XML bạn cung cấp.

## So sánh tệp trước và sau khi thay đổi

Dán XML gốc hoặc chọn **Mở tệp XML** trong mục **Trước**. Thêm phiên bản mới vào mục **Sau**, rồi chọn **So sánh sitemap**. Chọn **Tải ví dụ** để xem một sitemap có thêm danh mục, bỏ một trang cũ và liệt kê một URL hai lần.

Với website lớn, hãy so sánh hai chỉ mục sitemap để xem danh sách URL của các sitemap con thay đổi ra sao. Để kiểm tra từng trang, hãy mở sitemap con tương ứng trong mỗi phiên bản rồi so sánh hai tệp đó.

## Đọc kết quả so sánh URL

**Mới** và **Không còn** hiển thị những URL chỉ có trong một phiên bản. **Có trong cả hai** liệt kê các URL xuất hiện ở cả hai phiên bản. **Trùng lặp** đếm số lần xuất hiện trong từng tệp, vì vậy một URL có thể xuất hiện ở nhóm này và ở nhóm khác. Bạn có thể lọc theo một phần URL rồi chọn **Sao chép URL** để dán danh sách đã lọc vào danh sách kiểm tra khi di chuyển website hoặc bảng tính.

Công cụ đọc giá trị `<loc>` rồi so khớp toàn bộ nội dung sau khi bỏ khoảng trắng ở đầu và cuối. Nếu tên máy chủ, chuỗi truy vấn hoặc dấu gạch chéo cuối khác nhau, công cụ sẽ coi đó là URL khác. Thay đổi trường `lastmod` hoặc các trường khác không ảnh hưởng đến cách phân nhóm URL. Nếu sitemap mới thiếu một URL, hãy xác minh URL đó có được chủ động bỏ khỏi sitemap hay không, rồi kiểm tra riêng trang trên website.
