## Cách tải lịch sử hoạt động trên Strava

Trên trang web Strava, vào **Cài đặt → Tài khoản của tôi**. Trong mục tải xuống tài khoản, chọn **Bắt đầu** rồi chọn Yêu cầu tải xuống. Mở liên kết trong email, tải tệp về, giải nén rồi chọn `activities.csv` trong thư mục ngoài cùng. Công cụ không hỗ trợ tệp GPX đơn lẻ hoặc bảng tính đã đổi tên cột rồi lưu lại.

Tệp được xử lý ngay trong trình duyệt này. Bạn không cần đăng nhập hay kết nối tài khoản tại đây. Bản tổng hợp không chứa tên hoạt động, mô tả hay lộ trình. Hãy kiểm tra số liệu và tên các loại hoạt động trước khi chia sẻ bản sao.

## So sánh theo năm và môn thể thao

Chọn một năm để xem số liệu theo từng môn thể thao hoặc chọn một môn để so sánh giữa các năm. Kết hợp cả hai bộ lọc để chỉ xem các buổi chạy bộ hoặc đạp xe trong một năm cụ thể. Công cụ lấy năm từ ngày trong tệp xuất và không điều chỉnh múi giờ. Mỗi dòng được tính là một hoạt động, ngay cả khi hai dòng ghi lại cùng một buổi tập.

Ví dụ, chạy bộ 5 km và đạp xe 20 km cho tổng quãng đường 25 km, tương đương khoảng 15,53 dặm. Nếu chỉ chọn chạy bộ, kết quả là 5 km. Để xem lộ trình của một hoạt động, hãy mở tệp tương ứng trong [trình xem FIT](../fit-viewer/).

## Những số liệu nào được tính?

Tệp xuất tiêu chuẩn có hai cột quãng đường. Công cụ dùng cột thứ hai có đơn vị mét để tránh dùng quãng đường đã làm tròn khi hiển thị. Thời gian di chuyển được tính bằng tổng số giây thực sự di chuyển, loại trừ các khoảng dừng do Strava ghi nhận, rồi hiển thị theo giờ, phút và giây (h:mm:ss). Độ cao tăng là tổng số mét leo lên, không trừ số mét đi xuống. Các tổng được đổi đơn vị trước khi làm tròn.

Công cụ bỏ qua các dòng thiếu ID hoạt động dạng số, năm gồm 4 chữ số hoặc loại hoạt động. Số liệu bị thiếu hoặc không hợp lệ chỉ bị loại khỏi tổng của chỉ số tương ứng. Một buổi tập tại chỗ vẫn có thể được tính là một hoạt động dù không có quãng đường. Để tính pace từ thời gian và quãng đường của một lần chạy, hãy dùng [công cụ tính pace chạy bộ](../running-pace-calculator/).
