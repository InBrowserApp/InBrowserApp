## Cách đọc báo cáo JUnit XML

Tải tệp XML từ tác vụ CI hoặc chọn báo cáo kiểm thử trên máy. Ví dụ Maven Surefire thường ghi `TEST-*.xml` trong `target/surefire-reports`. Với pytest, chạy `pytest --junitxml=report.xml` rồi mở tệp tạo ra. Mỗi lần chọn một báo cáo UTF-8.

Chọn số lượng trạng thái để lọc kết quả. Tìm theo tên kiểm thử, lớp hoặc bộ kiểm thử. Mở rộng ca có chi tiết để xem thông báo, dấu vết ngăn xếp hoặc đầu ra được thu thập. Chỉ sao chép phần cần thiết và kiểm tra bí mật trong nhật ký trước khi chia sẻ.

## Các trạng thái kiểm thử có nghĩa gì?

Trình xem đọc các phần tử `testcase` trong một `testsuite` hoặc tập `testsuites`, kể cả bộ lồng nhau. Ví dụ ca `test_total` có `<failure message="Expected 42"/>` được tính là một kiểm thử thất bại. Giá trị `time` bằng `0.25` nghĩa là một phần tư giây.

- `failure` thường cho biết một khẳng định không đúng.
- `error` thường cho biết ngoại lệ bất ngờ hoặc vấn đề thiết lập.
- `skipped` đánh dấu kiểm thử không chạy.
- Ca không có ba phần tử con này được tính là đạt. Nếu có nhiều loại, thứ tự ưu tiên là error, failure rồi skipped.

## Vì sao tổng số có thể khác bảng điều khiển CI?

Số lượng lấy từ từng ca trong tệp này, không lấy tổng trong thuộc tính bộ kiểm thử. Tên trùng được tính riêng. Bảng điều khiển CI có thể gộp nhiều tệp hoặc nhóm các lần chạy lại. Thuộc tính trạng thái và tiện ích chạy lại riêng của trình chạy không được diễn giải. Chỉ đầu ra gắn trực tiếp với ca mới được hiển thị. Báo cáo chỉ có tổng bộ không có kết quả cá nhân để xem.

Để tìm trong nhật ký bảng điều khiển riêng, dùng [trình xem nhật ký văn bản](/vi/tools/text-log-viewer/). Để xem cấu trúc XML, dùng [XML sang JSON](/vi/tools/xml-to-json-converter/).
