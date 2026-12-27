## Chuyển danh sách phát thành bảng tính

Mở tệp M3U hoặc M3U8 UTF-8 để xem mười mục đầu. Tải CSV để sắp xếp bản nhạc theo thời lượng, kiểm tra đường dẫn trùng hoặc so sánh nhóm kênh trong Excel hay LibreOffice. Mỗi dòng không trống và không bắt đầu bằng `#` cung cấp một vị trí. Thứ tự và các mục lặp được giữ nguyên.

Ví dụ nếu `#EXTINF:183,Evening walk` được theo sau bởi `Music/walk.flac`, hàng có tiêu đề Evening walk, đường dẫn tương đối đó và thời lượng 183 giây. Đường dẫn không có siêu dữ liệu để trống tiêu đề và thời lượng. Dùng [công cụ chuyển đường dẫn M3U](/vi/tools/m3u-path-converter/) để cập nhật tên thư mục sau khi di chuyển tệp.

## Những trường IPTV nào được bao gồm?

CSV dùng bảy cột. `title`, `location`, `group` và `duration_seconds` được theo sau bởi `tvg-id`, `tvg-name` và `tvg-logo`. Tiêu đề có thể chứa dấu phẩy. Thời lượng âm như `-1` nghĩa là không biết độ dài và để trống thời lượng. URL logo được xuất dưới dạng văn bản.

Công cụ đọc `group-title` trên mục và hỗ trợ `#EXTGRP` cho một dãy kênh. Chỉ thị nhóm trống hoặc tiêu đề nhóm được chỉ định kết thúc nhóm trước. Tùy chọn trình phát và bình luận khác bị bỏ qua. Manifest HLS có chỉ thị `#EXT-X-` mô tả luồng và không thể chuyển ở đây. Một kênh trong danh sách thường vẫn có thể trỏ tới URL HLS.

## Mở CSV trong Excel

Nhập CSV dạng UTF-8 với dấu phẩy phân cách. Đặt cột ID và vị trí thành văn bản để giữ số 0 đầu và ngăn chuyển đổi tự động. Ô giống công thức được bảo vệ bằng dấu nháy đơn. Kiểm tra đường dẫn riêng tư và token truy cập trước khi chia sẻ. Tệp ở trong trình duyệt và không có địa chỉ media nào được truy cập.

Dùng [trình sửa CSV](/vi/tools/csv-editor/) để xóa cột nhạy cảm hoặc [công cụ chuyển CSV sang XLSX](/vi/tools/csv-to-xlsx-converter/) để tạo sổ làm việc.
