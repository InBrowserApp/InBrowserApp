## Tìm bản sao lưu

Mở thư mục hồ sơ Firefox qua `about:support`, tìm trong `bookmarkbackups` tệp như `bookmarks-2026-04-15_120_example.jsonlz4`. Sao chép bản sao lưu trước khi bắt đầu. Bản sao lưu thủ công `.json` cũng dùng được; `recovery.jsonlz4` là tệp phiên chứa thẻ và không dùng được.

## Chuyển đổi và nhập

Chọn hoặc thả bản sao lưu, kiểm tra số lượng và xem trước, rồi tải HTML. Bản xem trước hiển thị tối đa 20 liên kết; mọi liên kết được hỗ trợ, kể cả bản trùng và cấu trúc thư mục, đều được giữ. Trong Firefox chọn **Quản lý dấu trang → Nhập và sao lưu → Nhập dấu trang từ HTML**. [Nhập HTML](https://support.mozilla.org/vi/kb/import-bookmarks-html-file) thêm dấu trang, còn [Khôi phục](https://support.mozilla.org/vi/kb/restore-bookmarks-from-backup-or-move-them) thay thế bộ hiện tại. Nhập hai lần có thể tạo bản trùng. Chrome và Edge cũng nhập được HTML.

## Nội dung được giữ

Thứ tự thư mục, tiêu đề, địa chỉ HTTP và HTTPS cùng ngày tạo Firefox hợp lệ được giữ. Dấu phân cách, tìm kiếm nội bộ, lược đồ URL khác và liên kết chứa thông tin xác thực bị bỏ qua; thẻ, từ khóa và biểu tượng không được giữ. Tệp được xử lý cục bộ. Giữ riêng tư cả hai tệp vì địa chỉ có thể chứa thông tin cá nhân hoặc mã truy cập.

Dùng HTML đã tải với [Dấu trang sang CSV](../bookmarks-to-csv-converter/) để xem trong bảng tính. Với tệp Chromium `Bookmarks` hoặc `Bookmarks.bak`, dùng [Dấu trang Chrome sang HTML](../chrome-bookmarks-to-html-converter/).
