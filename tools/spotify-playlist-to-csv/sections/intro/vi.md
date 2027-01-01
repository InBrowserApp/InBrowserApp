## Cách xuất danh sách phát Spotify sang CSV

Đăng nhập Spotify, mở phần cài đặt quyền riêng tư của tài khoản rồi yêu cầu “Dữ liệu tài khoản” trong mục “Tải dữ liệu xuống”. Sau khi tải xuống, hãy mở tệp ZIP tại đây. Nếu đã giải nén, hãy chọn cùng lúc tất cả tệp danh sách phát từ cùng một lần tải, chẳng hạn `Playlist1.json` và `Playlist2.json`. URL của danh sách phát công khai và tệp lịch sử phát đều không chứa dữ liệu cần thiết cho việc chuyển đổi này.

Chọn tất cả danh sách phát hoặc một danh sách rồi tải CSV xuống. Tệp chỉ ghi lại thông tin mô tả tại thời điểm xuất, không chứa âm thanh và không thay đổi nội dung nào trên Spotify. Công cụ xử lý tệp ngay trên thiết bị nên bạn không cần đăng nhập tại đây. Hãy kiểm tra tên danh sách phát và tiêu đề các mục trước khi chia sẻ bảng tính.

## Bảng tính giữ thứ tự danh sách phát như thế nào?

Mỗi mục có một hàng riêng, kể cả các bài hát lặp lại. Nếu cùng một bài hát nằm ở vị trí thứ nhất và thứ tư, CSV sẽ giữ cả hai vị trí. Để khôi phục thứ tự ban đầu sau khi sắp xếp, hãy sắp xếp theo số tăng dần với `playlist_number` là tiêu chí thứ nhất và `position` là tiêu chí thứ hai. Số thứ tự danh sách phát giúp phân biệt các danh sách trùng tên trong lần chuyển đổi này.

Tệp lưu tiêu đề, tên nghệ sĩ hoặc chương trình podcast, album, ngày thêm và Spotify URI nếu có. Dữ liệu xuất từ trước và bài hát lưu trên thiết bị có thể có ít thông tin hơn. Các trường thiếu dữ liệu được để trống. Mục không nhận dạng được vẫn giữ nguyên vị trí và được gán loại `unknown`. Danh sách phát trống không tạo ra hàng nào. Để xem nội dung bạn thực sự đã nghe, hãy dùng công cụ [chuyển lịch sử nghe Spotify sang CSV](/vi/tools/spotify-history-to-csv/).

## Mở tệp trong Excel hoặc Google Trang tính

Nếu dữ liệu không tự tách thành các cột, hãy chọn mã hóa UTF-8 và dấu phẩy làm dấu phân tách khi nhập tệp. Công cụ thêm dấu nháy đơn trước văn bản có thể được bảng tính thực thi như công thức. Để đếm số lần một bài hát xuất hiện trong các danh sách phát, hãy loại bỏ giá trị trống rồi nhóm theo `spotify_uri` và đếm số hàng. Dùng [trình chuyển đổi CSV sang XLSX](/vi/tools/csv-to-xlsx-converter/) để lưu thành sổ làm việc.
