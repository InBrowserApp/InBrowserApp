## So sánh trung bình mẫu với giá trị mục tiêu

Kiểm định t một mẫu xem trung bình tổng thể có khác một giá trị xác định hay không khi chưa biết độ lệch chuẩn tổng thể. Dán các giá trị quan sát hoặc nhập cỡ mẫu, trung bình và độ lệch chuẩn mẫu. Dùng độ lệch chuẩn tính với mẫu số phương sai là `n − 1`. Mọi phép tính đều chạy trong trình duyệt.

Giả sử một nhóm giao hàng muốn kiểm tra mục tiêu 30 phút. Tám thời gian giao hàng tính bằng phút là `29 30 31 32 32 33 34 35`. Trung bình là 32 và độ lệch chuẩn mẫu là 2. Chênh lệch là **2 phút**. Với 7 bậc tự do, thống kê t khoảng 2.828 và giá trị p hai phía khoảng 0.0255. Khoảng tin cậy 95% hai phía cho trung bình tổng thể khoảng 30.33 đến 33.67 phút.

## Một phía hay hai phía?

Chọn giả thuyết đối trước khi xem dữ liệu. Dùng kiểm định hai phía nếu chênh lệch theo cả hai hướng đều quan trọng. Nếu câu hỏi ban đầu là trung bình có vượt quá 30 phút không, giá trị p phía trên khoảng 0.0127. Kiểm định trung bình dưới 30 cho giá trị khoảng 0.9873. Thay đổi giả thuyết đối sẽ thay đổi giá trị p. Khoảng được hiển thị luôn là khoảng hai phía.

Sai số chuẩn là `s / √n`. Lấy trung bình mẫu trừ giá trị mục tiêu rồi chia cho sai số chuẩn để được t. Khi giả thuyết không và các giả định kiểm định đúng, giá trị p đo xác suất nhận được thống kê ít nhất cực đoan như vậy theo hướng đã chọn. Giá trị p lớn không chứng minh sự bằng nhau.

## Khi nào dùng kiểm định khác

Các quan sát cần độc lập. Với mẫu nhỏ, hãy kiểm tra độ lệch lớn và các giá trị ngoại lai, đồng thời chỉ dùng kiểm định này nếu tổng thể gần phân phối chuẩn. Với hai nhóm độc lập, dùng [kiểm định t Welch](../two-sample-t-test-calculator/). Với hai phép đo trên cùng đối tượng, dùng [kiểm định t ghép cặp](../paired-t-test-calculator/). Để ước lượng trung bình mà không kiểm định mục tiêu, dùng [máy tính khoảng tin cậy](../confidence-interval-calculator/).
