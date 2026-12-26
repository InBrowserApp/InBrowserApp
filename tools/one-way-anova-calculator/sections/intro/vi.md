## So sánh trung bình của nhiều nhóm

Phân tích phương sai một yếu tố (ANOVA) so sánh kết quả dạng số giữa các nhóm độc lập được xác định bởi một yếu tố. Ví dụ, so sánh điểm thi của ba lớp được dạy bằng các phương pháp khác nhau. Dán mỗi nhóm vào một cột, không có hàng tiêu đề. Mỗi nhóm cần ít nhất hai giá trị; kích thước các nhóm có thể khác nhau. Các ô trống trong bảng tính được bỏ qua trong cột tương ứng.

## Đọc bảng ANOVA

Trong ví dụ, các nhóm là `1, 2, 3`, `3, 4, 5` và `5, 6, 7`, với trung bình lần lượt là 2, 4 và 6. Giả thuyết không là tất cả trung bình tổng thể đều bằng nhau.

Tổng bình phương (SS) giữa các nhóm là 24 và SS trong nhóm là 6. Chia mỗi giá trị cho bậc tự do (df) tương ứng để được bình phương trung bình (MS). Với ba nhóm và chín quan sát, bậc tự do lần lượt là 2 và 6. Tỷ số hai bình phương trung bình cho **F(2, 6) = 12** và **giá trị p phía đuôi phải là 0,008**.

Eta bình phương (η²) là SS giữa các nhóm chia cho SS tổng. Ở đây, 24 / 30 = 0,8, nên việc thuộc nhóm giải thích 80% biến thiên quan sát được. Chỉ điều này không chứng minh quan hệ nhân quả.

## Khi nào nên dùng kiểm định này?

Kiểm định F cổ điển giả định các quan sát độc lập, phần dư có phân phối gần chuẩn và phương sai tổng thể bằng nhau. So sánh độ lệch chuẩn mẫu và kiểm tra giá trị ngoại lai, đặc biệt khi kích thước nhóm khác nhau. Với hai nhóm độc lập có phương sai không bằng nhau, dùng [kiểm định t hai mẫu Welch](../two-sample-t-test-calculator/). Với phép đo trước và sau trên cùng người, dùng [kiểm định t ghép cặp](../paired-t-test-calculator/).

Giá trị p nhỏ là bằng chứng cho thấy ít nhất một trung bình khác biệt, nhưng không cho biết nhóm nào khác nhau. Dùng phương pháp so sánh nhiều cặp như kiểm định Tukey để tìm hiểu từng cặp.
