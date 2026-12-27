## Xuất dấu trang trình duyệt sang bảng tính như thế nào?

Trong Chrome, mở trình quản lý dấu trang và chọn **Xuất dấu trang** từ trình đơn. Trong Edge, mở mục Yêu thích và chọn **Xuất mục yêu thích**. Trong Firefox, mở thư viện dấu trang và dùng **Nhập và sao lưu** rồi chọn «Xuất dấu trang sang HTML». Hãy chọn HTML thay vì bản sao lưu JSON của Firefox.

Thả tệp HTML UTF-8 vào đây, kiểm tra bản xem trước và tải CSV. Mở bằng Excel, Numbers hoặc Google Sheets để sắp xếp theo thư mục hay tìm URL trùng. Công cụ đọc tệp cục bộ mà không truy cập trang đã lưu hoặc tải biểu tượng dấu trang. CSV có thể chứa liên kết riêng tư, hãy kiểm tra trước khi chia sẻ.

## CSV chứa gì?

Mỗi dấu trang web tạo một dòng theo thứ tự ban đầu. Các cột là `URL`, `Title`, `Folder` và `AddedUTC`. Ví dụ, thư mục Standards bên trong Work có đường dẫn `Work/Standards`. Liên kết cấp cao nhất có ô thư mục trống. Địa chỉ trùng vẫn được giữ lại ngay cả khi tiêu đề giống nhau.

Trong tên thư mục, `/` được thay bằng `~1` và `~` bằng `~0`. Trình tạo dấu trang dùng cột bổ sung `FolderEncoding` để khôi phục các ký tự gốc.

Công cụ đọc `ADD_DATE` dưới dạng giây Unix và ghi dấu thời gian UTC khi có dữ liệu. Ngày thiếu để trống. Tiêu đề và đường dẫn có thể bắt đầu bằng công thức bảng tính được thêm dấu nháy đơn ở đầu.

## Những mục nào bị bỏ qua?

Công cụ chấp nhận liên kết HTTP và HTTPS không chứa thông tin đăng nhập nhúng. Bookmarklet, tệp cục bộ và trang cài đặt trình duyệt bị bỏ qua. Thư mục trống và dấu phân cách không tạo dòng. Giới hạn tệp là 20 MiB; bản xuất lớn có nhiều đường dẫn dài lặp lại cũng có thể vượt giới hạn đầu ra.

Để tạo lại tệp nhập trình duyệt sau khi sửa bảng tính, dùng [công cụ tạo HTML dấu trang](/vi/tools/bookmarks-html-generator/). Để thu thập liên kết từ trang web thông thường, dùng [công cụ trích xuất liên kết HTML](/vi/tools/html-link-extractor/).
