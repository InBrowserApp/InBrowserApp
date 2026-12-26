## Chuyển danh sách URL thành dấu trang trình duyệt

Dán mỗi địa chỉ web đầy đủ trên một dòng hoặc mở tệp TXT, CSV hoặc TSV mã hóa UTF-8. Với danh sách đơn giản, mỗi URL được dùng làm tiêu đề dấu trang. Để đặt tên và sắp xếp liên kết vào thư mục, hãy sao chép bảng từ Excel hoặc Google Sheets, bao gồm hàng tiêu đề.

### Chuyển CSV thành dấu trang có thư mục

Dùng tên cột `URL`, `Title` và `Folder` theo thứ tự bất kỳ. Chỉ `URL` là bắt buộc. Phân cách các cột bằng dấu phẩy, dấu chấm phẩy hoặc tab. Trong tệp phân cách bằng dấu phẩy, đặt tiêu đề chứa dấu phẩy trong dấu ngoặc kép.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Thao tác này tạo thư mục Work chứa News và thư mục con Reading chứa hướng dẫn. Dùng `/` giữa các tên thư mục, tối đa 20 cấp. Để trống thư mục để tạo dấu trang ở cấp cao nhất. Các đường dẫn giống nhau dùng chung thư mục. URL trùng lặp được giữ lại để cùng một tài nguyên có thể xuất hiện trong nhiều thư mục.

### Nhập tệp HTML đã tải xuống

Kiểm tra các bản ghi bị bỏ qua trước khi tải `bookmarks.html`. Chỉ chấp nhận URL HTTP và HTTPS đầy đủ, không chứa thông tin đăng nhập. Bản xem trước hiển thị tối đa 50 dấu trang. Tệp tải xuống chứa mọi dấu trang được chấp nhận ở định dạng Netscape Bookmarks HTML.

Trên Chrome hoặc Edge dành cho máy tính, mở trình quản lý dấu trang hoặc mục yêu thích và chọn nhập từ tệp HTML. Trong Firefox, mở phần quản lý dấu trang, chọn nhập và sao lưu rồi nhập dấu trang từ HTML. Nhập lại tệp có thể tạo bản trùng lặp.

Để thu thập địa chỉ từ ghi chú, hãy [trích xuất URL từ văn bản](/vi/tools/url-extractor/). Để kiểm tra bảng tính trước khi nhập, mở [Trình chỉnh sửa CSV](/vi/tools/csv-editor/).
