## Xuất dữ liệu tập luyện TCX cho Excel

Mở hoạt động hoặc lộ trình `.tcx` mã hóa UTF-8, kiểm tra bản xem trước rồi tải CSV UTF-8. Mỗi điểm track thành một hàng theo thứ tự trong tệp. Dùng số vòng và track để nhóm các mẫu. Dấu thời gian giữ độ lệch múi giờ gốc. Khoảng ghi có thể khác nhau, vì vậy hãy dùng cột thời gian để vẽ biểu đồ.

## Đọc các số đo

Chỉ các cột có dữ liệu mới xuất hiện. Ví dụ, bài đạp xe trong nhà có thể có `heart_rate_bpm` và `power_w` mà không có lộ trình. Ô trống nghĩa là số đo thiếu hoặc không hợp lệ. Giá trị 0 W được ghi vẫn là 0. Khoảng cách và độ cao tính bằng mét, tốc độ tính bằng mét trên giây.

Tốc độ, công suất và nhịp bước chạy lấy từ phần mở rộng Garmin TPX. CSV tách nhịp bước chạy khỏi nhịp đạp xe và giữ số lần mỗi phút ban đầu. Một số thiết bị đếm theo sải, nên 85 có thể tương ứng 170 bước mỗi phút.

## Dữ liệu nào được giữ riêng tư?

Việc xử lý diễn ra trong trình duyệt. Tọa độ GPS mặc định bị tắt. CSV dùng tên cột tiếng Anh và dấu chấm thập phân, bỏ qua tên, ghi chú và tổng kết vòng. Thời gian và số đo cảm biến vẫn có thể nhận diện bài tập. Để xem lộ trình, mở [trình xem TCX](../tcx-viewer/). Với tệp FIT, dùng [chuyển FIT sang CSV](../fit-to-csv-converter/).
