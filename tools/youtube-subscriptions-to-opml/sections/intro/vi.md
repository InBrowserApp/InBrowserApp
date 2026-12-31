## Cách đưa các kênh YouTube đã đăng ký vào trình đọc RSS

Trong Google Takeout, chọn “YouTube và YouTube Music”. Trong danh sách dữ liệu cần xuất, chọn mục kênh đăng ký. Tạo bản xuất, tải tệp lưu trữ xuống rồi giải nén. Mở `subscriptions.csv` tại đây. Tên tệp và thư mục có thể khác nhau tùy theo ngôn ngữ của tài khoản.

Dùng tệp CSV gốc có 3 cột theo thứ tự ID kênh, URL kênh và tên kênh. Công cụ đọc tệp đã giải nén ngay trên thiết bị của bạn, không đăng nhập vào tài khoản, không tải danh sách lên mạng và không truy cập trang của các kênh.

## Chọn kênh và tải tệp OPML

Ban đầu, tất cả các kênh có ID hợp lệ đều được chọn. Tìm theo tên hoặc ID kênh rồi bỏ chọn những kênh bạn không muốn xuất. Nếu chỉ muốn xuất vài kênh, hãy xóa nội dung ô tìm kiếm, bỏ chọn tất cả kết quả rồi chọn các kênh cần xuất. Khi thay đổi từ khóa tìm kiếm, các lựa chọn của bạn vẫn được giữ nguyên.

Tải tệp OPML rồi dùng chức năng nhập của trình đọc RSS. Các nguồn cấp được gom vào thư mục YouTube. Bạn có thể đổi tên hoặc sắp xếp lại bằng [trình chỉnh sửa OPML](../opml-editor/). Nếu trình đọc hỗ trợ nhập từng URL nguồn cấp, bạn có thể sao chép các địa chỉ đã chọn, mỗi dòng một địa chỉ.

## Các kênh trùng lặp hoặc thiếu thông tin được xử lý thế nào?

Mỗi ID kênh riêng biệt tạo ra một URL nguồn cấp có dạng `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Nếu một ID xuất hiện nhiều lần, công cụ chỉ giữ lại lần đầu tiên. Nếu thiếu tên kênh, công cụ dùng ID thay thế. Các dòng không có ID hợp lệ sẽ bị bỏ qua. Công cụ không kiểm tra xem kênh còn truy cập được hay không.

Tệp OPML chỉ chứa danh sách kênh đã đăng ký. Tệp không chứa video và không thay đổi tài khoản YouTube của bạn. Để xử lý danh sách video đã xem, hãy dùng công cụ [chuyển nhật ký xem YouTube sang CSV](../youtube-watch-history-to-csv/).
