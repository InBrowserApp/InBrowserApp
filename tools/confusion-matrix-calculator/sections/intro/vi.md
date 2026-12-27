## Cách đọc ma trận nhầm lẫn

Chọn lớp cần phát hiện làm lớp dương, chẳng hạn thư rác. Thư thường thuộc lớp âm. Hàng thể hiện lớp thực tế, cột thể hiện dự đoán. Nhập **số mẫu** ở cùng một ngưỡng và điền 0 nếu không có mẫu nào.

Trong 200 thư, bộ lọc chuyển đúng 90 thư thường (TN) và phát hiện 80 thư rác (TP). Bộ lọc đánh dấu nhầm 10 thư thường (FP) và bỏ sót 20 thư rác (FN).

Nếu dự đoán nằm trên hàng, hãy chuyển vị bảng. Khi lớp âm đứng trước, hàng trên là `TN, FP` và hàng dưới là `FN, TP`. Kiểm tra thứ tự lớp trước khi sao chép từ scikit-learn.

## Precision, recall và điểm F1

- **Precision** là tỷ lệ thư thực sự là thư rác trong số thư bị đánh dấu. `TP / (TP + FP)` cho 80 trên 90, tức **88,89%**.
- **Recall** (độ nhạy) là tỷ lệ thư rác được phát hiện. `TP / (TP + FN)` cho 80 trên 100, tức **80%**.
- **F1** là trung bình điều hòa của precision và recall khi cả hai đều dương. Công thức `2 × TP / (2 × TP + FP + FN)` cho **84,21%**.

Ưu tiên precision nếu chặn nhầm thư quan trọng gây thiệt hại lớn, hoặc recall nếu bỏ sót thư rác đáng lo hơn. Mỗi ngưỡng cần một ma trận riêng.

## Khi nào độ chính xác tổng thể gây hiểu lầm?

Độ chính xác tổng thể là tỷ lệ dự đoán đúng `(TP + TN) / total`. Nếu chỉ 1% là thư rác, cho qua tất cả vẫn đạt 99% dù không phát hiện thư rác nào.

Độ đặc hiệu là `TN / (TN + FP)` và tỷ lệ dương tính giả là `FP / (TN + FP)`. Độ chính xác cân bằng lấy trung bình độ đặc hiệu và độ nhạy, cho hai lớp trọng số bằng nhau. Xem ảnh hưởng của tỷ lệ nền đến precision bằng [công cụ tính định lý Bayes](../bayes-theorem-calculator/).

Dấu gạch ngang chỉ mẫu số bằng 0. Nếu không dự đoán mẫu nào là dương thì precision không xác định. Khi đó, nếu có mẫu dương thực tế, recall và F1 đều bằng 0. Độ chính xác cân bằng cần ít nhất một mẫu thực tế ở mỗi lớp.
