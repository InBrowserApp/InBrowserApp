## Xuất ghi chú Google Keep bằng Google Takeout

Trong Google Takeout, bỏ chọn tất cả sản phẩm, chọn Keep và yêu cầu xuất ZIP. Tải kho lưu trữ xuống rồi mở tại đây. Bạn cũng có thể chọn từng tệp JSON từ thư mục Keep đã giải nén. ZIP là lựa chọn tốt nhất khi ghi chú có hình ảnh hoặc bản ghi âm.

Tìm theo tiêu đề để kiểm tra ghi chú, rồi sao chép Markdown hoặc tải một tệp `.md`. Tải ZIP để lấy toàn bộ nhóm ghi chú. Tìm kiếm chỉ thay đổi phần xem trước. Các tệp được xử lý cục bộ trong trình duyệt của bạn.

## Nội dung Markdown

Mỗi ghi chú có tên tệp được đánh số để các ghi chú cùng tiêu đề vẫn tách biệt. Tiêu đề trở thành đầu đề. Mục đã đánh dấu trở thành `- [x] Sắp hành lý` và mục chưa đánh dấu trở thành `- [ ] Sắp hành lý`. Danh sách kiểm giữ nguyên thứ tự trong bản xuất JSON. Nhãn, ngày UTC có sẵn và trạng thái ghim hoặc lưu trữ xuất hiện trong phần đầu YAML.

Ghi chú đã lưu trữ được đưa vào. Ghi chú trong thùng rác và bản ghi không đọc được sẽ bị bỏ qua. Công cụ dùng văn bản thuần và dữ liệu danh sách kiểm. Định dạng phong phú, lời nhắc, người cộng tác và quyền chia sẻ không được chuyển sang.

## Chuyển tệp vào Obsidian

Giải nén ZIP đã tải vào một thư mục trong kho lưu trữ của bạn. Đặt thư mục `media` cạnh các tệp Markdown để liên kết tương đối hoạt động. Hình ảnh và bản ghi âm được hỗ trợ phải nằm cùng thư mục trong kho lưu trữ với ghi chú tương ứng. Tệp JSON riêng chỉ chứa tham chiếu đến tệp đính kèm, không chứa nội dung của chúng.

Kiểm tra số lượng trước khi xóa bản gốc. Nếu thiếu tệp đính kèm, hãy tìm trong các phần khác của bản xuất Takeout. Sau khi sắp xếp lại thư mục, bạn có thể dùng [Công cụ kiểm tra liên kết cục bộ Markdown](../markdown-local-link-checker/) hoặc [Trình xem trước Markdown](../markdown-previewer/) để kiểm tra ghi chú.
