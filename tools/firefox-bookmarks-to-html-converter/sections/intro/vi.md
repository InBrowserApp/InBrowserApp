## Tìm bản sao lưu dấu trang Firefox

Mở `about:support` trong Firefox và tìm thư mục hồ sơ. Mở `bookmarkbackups` rồi sao chép tệp `.jsonlz4` có ngày trước khi dấu trang biến mất. Bạn cũng có thể dùng bản sao lưu `.json` tạo thủ công từ Thư viện. Tệp khôi phục phiên chứa các thẻ và không dùng được ở đây.

## Nhập HTML mà không khôi phục toàn bộ bản sao lưu

Chọn bản sao lưu, kiểm tra bản xem trước và tải tệp HTML. Trong Firefox, mở “Quản lý dấu trang”, sau đó chọn Nhập và sao lưu rồi “Nhập dấu trang từ HTML”. [Nhập HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file) sẽ thêm dấu trang và có thể tạo mục trùng lặp. [Khôi phục bản sao lưu](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them) sẽ thay thế dấu trang hiện có.

## HTML chứa những gì

Bản xem trước hiển thị tối đa 20 dấu trang. Tệp HTML cũng giữ lại tiêu đề và ngày thêm hợp lệ.

Công cụ giữ liên kết HTTP và HTTPS, thứ tự thư mục và các mục trùng lặp. Các truy vấn nội bộ và liên kết chứa thông tin đăng nhập được bỏ qua. Thẻ, biểu tượng và dấu phân cách không được chuyển. Việc chuyển đổi diễn ra trong trình duyệt này. URL có thể chứa thông tin riêng tư, vì vậy hãy giữ an toàn cả hai tệp.

Dùng [công cụ chuyển dấu trang sang CSV](../bookmarks-to-csv-converter/) để xem liên kết đã xuất trong bảng tính. Với hồ sơ Chromium, hãy dùng [công cụ chuyển đổi Chrome và Edge](../chrome-bookmarks-to-html-converter/).
