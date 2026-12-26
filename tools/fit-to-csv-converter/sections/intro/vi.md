## Xuất mẫu tập luyện từ tệp FIT

Mở hoạt động hoặc tuyến đường `.fit` từ đồng hồ Garmin, máy tính xe đạp hoặc ứng dụng tập luyện. Kiểm tra bản xem trước và tải CSV UTF-8 cho Excel hoặc bảng tính khác. Xử lý diễn ra trong trình duyệt. Tọa độ GPS mặc định tắt; ngay cả khi không có tọa độ, dấu thời gian và số đo cảm biến vẫn có thể là dữ liệu cá nhân.

## Cách đọc CSV

Mỗi FIT record thành một hàng theo thứ tự ban đầu. Khoảng ghi có thể thay đổi. Dùng dấu thời gian UTC để vẽ biểu đồ buổi tập theo thời gian. Dấu thời gian tương đối không trở thành ngày lịch. Nếu tệp chứa nhiều tệp FIT nối lại, số tệp xác định từng phần.

Cột chỉ xuất hiện khi có dữ liệu. Ô trống nghĩa là thiếu số đo. Ví dụ, buổi đạp xe trong nhà có thể có `power_w` và `heart_rate_bpm` mà không có tuyến GPS. Số đo công suất 0 W vẫn là 0. Tốc độ tính bằng mét mỗi giây, khoảng cách và độ cao bằng mét. Tốc độ và độ cao nâng cao được ưu tiên hơn trường tiêu chuẩn.

## Nội dung không được xuất

CSV dùng tên cột tiếng Anh cố định và dấu chấm thập phân. Công cụ bao gồm các trường record phổ biến, bỏ qua tổng kết vòng, sự kiện và trường tùy chỉnh của nhà phát triển. Nhịp đạp là số chu kỳ mỗi phút như đã ghi và có thể khác số bước mỗi phút của ứng dụng chạy. Để xem tuyến hoặc tải GPX, mở [trình xem FIT](../fit-viewer/). Với tuyến GPX, dùng [GPX sang CSV](../gpx-to-csv-converter/).
