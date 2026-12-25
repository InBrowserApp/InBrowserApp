## Khi nào dùng kiểm định t hai mẫu

Dùng kiểm định t Welch để so sánh trung bình của hai nhóm độc lập, kể cả khi cỡ mẫu hoặc phương sai khác nhau. Ví dụ so sánh điểm thi của hai nhóm học sinh. Nếu cùng học sinh làm cả hai bài, hãy dùng kiểm định cặp. Các quan sát trong từng nhóm cũng phải độc lập. Với mẫu nhỏ, kiểm tra phân phối gần chuẩn và không có ngoại lệ quá mạnh.

Nhập cỡ mẫu, trung bình và **độ lệch chuẩn mẫu** của mỗi nhóm (dùng `n − 1`). Nếu có từng điểm số, hãy tính riêng các thống kê bằng [máy tính độ lệch chuẩn](../standard-deviation-percentile-calculator/) trước. Ở đây cả hai độ lệch chuẩn mẫu phải dương.

## Đọc giá trị p và khoảng tin cậy

Giả sử 30 học sinh nhóm A có điểm trung bình 85, độ lệch chuẩn 10; 25 học sinh nhóm B có trung bình 79, độ lệch chuẩn 12. Chênh lệch quan sát là **6 điểm**. Khoảng tin cậy 95% cho chênh lệch trung bình tổng thể khoảng −0,07 đến 12,07 điểm.

Sai số chuẩn là `SE = √(10²/30 + 12²/25)`. Chia 6 cho sai số này được `t ≈ 1,99`. Công thức Welch cho khoảng 46,83 bậc tự do. Khi hai trung bình tổng thể bằng nhau và các giả định kiểm định đúng, xác suất thấy thống kê t ít nhất cực đoan như vậy theo một trong hai phía là khoảng **5,25%**.

Ở mức ý nghĩa 5%, kết quả này chưa đủ để bác bỏ giả thuyết trung bình bằng nhau. Khoảng chứa 0 nhưng cũng cho phép A có lợi thế đáng kể. Kiểm định không chứng minh tính tương đương. Để ước tính một trung bình tổng thể, dùng [máy tính khoảng tin cậy](../confidence-interval-calculator/).
