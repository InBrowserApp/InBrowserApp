## Cách xem thống kê Letterboxd

Xuất dữ liệu từ [phần cài đặt dữ liệu của Letterboxd](https://letterboxd.com/settings/data/). Giải nén ZIP rồi chọn `diary.csv` trong thư mục chính. Tệp chỉ được xử lý trong trình duyệt. Bạn có thể tải ví dụ để thử biểu đồ mà không cần tài khoản.

Chọn một năm để xem đủ 12 tháng, kể cả tháng không xem phim. Bạn có thể sao chép bản tóm tắt gồm số lượt và điểm số vào nhật ký phim. Bản này không chứa tên phim hay thẻ.

## Một lượt xem được tính thế nào?

Mỗi mục nhật ký được tính một lần. Xem hai phim vào thứ Bảy rồi xem lại một trong hai phim vào Chủ nhật là ba lượt xem trong hai ngày. Chỉ các dòng có giá trị `Yes` ở cột `Rewatch` mới được tính là lượt xem lại.

Biểu đồ dùng `Watched Date` ở dạng `YYYY-MM-DD`. Nếu bảng tính đã đổi ngày thành dạng như `03/04/21`, hãy chọn ngày hay tháng đứng trước theo tệp của bạn. Năm có hai chữ số được hiểu là 2000–2099. Nếu không chắc, hãy mở lại CSV gốc từ ZIP. Phim xem ngày 31 tháng 12 và ghi ngày 2 tháng 1 vẫn được tính vào tháng 12. `Date` là ngày ghi nhật ký, còn `Year` là năm phát hành phim. Mục không có ngày xem hợp lệ vẫn tính vào tổng số lượt nhưng không cộng thêm ngày xem.

## Cách tính điểm trung bình

Chỉ tính điểm từ nửa sao đến năm sao, mỗi mức cách nhau nửa sao. Với 4 sao, 3½ sao và một lượt không chấm điểm, trung bình hai điểm là 3,75 sao. Biểu đồ cho biết bạn đã cho mỗi mức điểm bao nhiêu lần.

`watched.csv` và `ratings.csv` không có cùng lịch sử xem như nhật ký. Với dữ liệu xuất từ Netflix, hãy dùng [Thống kê xem Netflix](../netflix-viewing-stats/).
