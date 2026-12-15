## Cách tạo đường cong easing CSS

Chọn mẫu hoặc kéo hai điểm điều khiển. Bạn cũng có thể nhập trực tiếp tọa độ. Chọn **Phát** để so sánh đường cong với chuyển động tuyến tính trong cùng thời lượng. Sao chép giá trị vào một transition CSS hoặc dùng làm giá trị của `animation-timing-function`.

Ví dụ, `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` làm thay đổi `transform` bắt đầu chậm, tăng tốc rồi chậm lại. Đường cong này tương đương `ease-in-out`. Thay đổi `300ms` để điều chỉnh thời lượng mà không đổi đường cong.

## Cách đọc biểu đồ

Trục ngang biểu thị thời gian đã qua theo tỷ lệ của tổng thời lượng. Trục dọc biểu thị tiến độ từ giá trị đầu đến giá trị cuối. Đoạn càng dốc thì thay đổi càng nhanh. Biểu đồ mô tả nhịp thời gian, không phải đường đi của vật thể trên màn hình.

Các điểm đầu cuối cố định tại `(0, 0)` và `(1, 1)`. Bốn số trong `cubic-bezier(x1, y1, x2, y2)` mô tả hai điểm điều khiển trung gian. CSS yêu cầu cả hai tọa độ X nằm giữa 0 và 1. Y có thể nằm ngoài phạm vi đó. Thử `cubic-bezier(0.34, 1.56, 0.64, 1)` để thấy vật thể vượt đích rồi trở lại. Các thuộc tính có phạm vi giới hạn như độ mờ có thể che hiệu ứng này.

## Nên dùng mẫu nào?

Thử `ease-out` khi phần tử xuất hiện nhanh rồi chậm dần đến khi dừng. Dùng `ease-in` khi phần tử rời đi và tăng tốc. Chọn `linear` cho tốc độ không đổi. Khi tạo hoạt ảnh giao diện, hãy tôn trọng cài đặt `prefers-reduced-motion` của người dùng. Với hiệu ứng rê chuột trên thẻ, dùng [công cụ tạo bóng hộp CSS](/vi/tools/css-box-shadow-generator/) để thiết kế hai trạng thái bóng.
