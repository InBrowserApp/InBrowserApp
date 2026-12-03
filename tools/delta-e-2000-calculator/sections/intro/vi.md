## So sánh màu Lab mục tiêu với màu đo được

Dùng công cụ Delta E 2000 để kiểm tra hàng loạt kết quả đo màu của bản in thử, mẫu bao bì hoặc lô sản xuất. Mở tệp CSV hoặc dán các hàng từ bảng tính. Mỗi hàng ghép một màu mục tiêu với một mẫu đo. Hai bộ giá trị CIELAB cần dùng cùng điều kiện đo, bao gồm nguồn sáng chuẩn và người quan sát chuẩn.

Chọn **Thử với dữ liệu mẫu** để xem định dạng. Các cột bắt buộc gồm `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` và `measured_b`. Có thể điền tên hoặc mã mẫu vào cột `sample`. Các cột có thể xuất hiện theo bất kỳ thứ tự nào.

## Đối chiếu mẫu với dung sai

CIEDE2000 gộp chênh lệch về độ sáng, độ rực và sắc tướng thành một giá trị độ lệch màu, ký hiệu là ΔE00. Giá trị 0 nghĩa là các tọa độ Lab trùng nhau. Hãy dùng dung sai đã thống nhất cho công việc. Ví dụ, cặp màu xanh dương trong dữ liệu mẫu có ΔE00 bằng 2.0425. Cặp này cần xem lại nếu dung sai là 2, nhưng nằm trong dung sai nếu ngưỡng là 2.1. Phép kiểm tra dùng giá trị tính được trước khi làm tròn. Mẫu có kết quả bằng đúng ngưỡng vẫn nằm trong dung sai.

Bật **Chỉ hiện các hàng cần xem lại** để tìm mẫu vượt dung sai và hàng có giá trị cần sửa. Công cụ không tính độ lệch màu cho hàng bị thiếu tọa độ Lab hoặc có tọa độ không đọc được.

## Tải báo cáo độ lệch màu

CSV kết quả chứa mọi mẫu, hai bộ giá trị Lab, dung sai, kết quả ΔE00 và trạng thái. Bộ lọc chỉ đổi các hàng hiển thị trên màn hình. CSV tải về luôn chứa cả lô để bạn gửi cho nhà cung cấp hoặc lưu cùng hồ sơ đo. Dữ liệu được xử lý ngay trong trình duyệt.

[Ghi chú triển khai và dữ liệu kiểm thử của Sharma, Wu và Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)
