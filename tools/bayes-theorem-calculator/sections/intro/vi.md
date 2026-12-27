## Sau cảnh báo, khả năng có lỗi thực sự là bao nhiêu?

Giả sử 1% linh kiện bị lỗi. Máy quét đánh dấu 90% linh kiện lỗi và 5% linh kiện tốt. Trong 10.000 linh kiện, dự kiến 100 linh kiện lỗi tạo ra 90 cảnh báo đúng và 9.900 linh kiện tốt tạo ra 495 cảnh báo sai. Chỉ 90 trong 585 linh kiện bị đánh dấu thực sự lỗi, khoảng 15,38%. Ngay cả tỷ lệ dương tính giả nhỏ cũng đáng kể khi linh kiện tốt nhiều hơn rất nhiều.

## Nhập ba xác suất

Dùng tỷ lệ cơ sở trong nhóm được kiểm tra làm xác suất tiên nghiệm. Tỷ lệ dương tính thật còn gọi là độ nhạy. Nếu biết độ đặc hiệu, lấy 100% trừ đi giá trị đó để được tỷ lệ dương tính giả. Ví dụ, độ đặc hiệu 95% nghĩa là 5% linh kiện tốt cho kết quả dương tính giả.

## Định lý Bayes

Gọi `A` là có lỗi và `B` là có cảnh báo. Xác suất cảnh báo là `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Chia xác suất vừa có lỗi vừa có cảnh báo cho tổng này để được xác suất hậu nghiệm `P(A|B) = P(A) × P(B|A) / P(B)`.

Nếu cảnh báo không thể xảy ra, xác suất hậu nghiệm không xác định. Số trường hợp dự kiến có thể là số thập phân. Để ước tính xác suất có số cảnh báo nhất định trong các lần kiểm tra độc lập với cùng xác suất cảnh báo, dùng tùy chọn nhị thức trong [máy tính phân phối xác suất](../probability-distribution-calculator/).
