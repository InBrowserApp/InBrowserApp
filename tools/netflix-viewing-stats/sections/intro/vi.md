## Cách tải lịch sử xem Netflix

Mở tài khoản Netflix trong trình duyệt. Trong phần Hồ sơ, chọn hồ sơ muốn phân tích và mở Lịch sử xem. Cuộn xuống cuối trang và chọn Tải xuống tất cả. Xem [hướng dẫn Netflix](https://help.netflix.com/vi/node/101917) nếu tên menu khác. Mở tệp CSV vừa tải tại đây, thường có tên `NetflixViewingHistory.csv`. Không cần kết nối tài khoản.

Dùng tệp của một hồ sơ có hàng tiêu đề, tên nội dung và ngày theo thứ tự đó. Tệp xuất dữ liệu tài khoản lớn hơn có tên `ViewingActivity.csv` có bố cục khác. Mỗi lần mở một tệp. Phân tích chạy trên thiết bị và xóa báo cáo sẽ xóa báo cáo khỏi trang.

## Khám phá năm xem của bạn

So sánh số lượng theo năm hoặc chọn một năm để xem chi tiết theo tháng. Mở rộng một ngày có nhiều lượt xem để xem tối đa 10 mục của ngày đó. Bản tóm tắt gồm tối đa 5 ngày xem nhiều nhất, ngày gần đây hơn đứng trước khi số lượng bằng nhau. Bản tóm tắt sao chép không có tên nội dung.

Nếu có 3 tập vào thứ Sáu và một phim vào thứ Bảy, kết quả là 4 mục, hai ngày hoạt động và chuỗi hai ngày. Hàng lặp thêm một mục nhưng không thêm tên nội dung hay ngày mới. Tên được so sánh đầy đủ sau khi bỏ khoảng trắng ở hai đầu. Tệp không có thời lượng nên không thể cho biết số giờ xem hoặc bạn đã xem hết phim hay chưa.

## Ngày và chuỗi

Chuỗi dài nhất đếm các ngày lịch liên tiếp có ít nhất một mục. Chuỗi có thể qua năm mới khi chọn tất cả các năm. Chọn một năm sẽ giới hạn chuỗi trong năm đó.

Nếu ngày như `03/04/24` có thể là ngày 4 tháng 3 hoặc ngày 3 tháng 4 và phần còn lại của tệp không làm rõ thứ tự, hãy chọn tháng trước hoặc ngày trước. Năm hai chữ số được hiểu là 2000–2099. Với tệp xuất đã chỉnh sửa, dùng [công cụ chuyển định dạng ngày](/vi/tools/date-format-converter/) để thống nhất ngày và [trình chỉnh sửa CSV](/vi/tools/csv-editor/) để kiểm tra các cột.
