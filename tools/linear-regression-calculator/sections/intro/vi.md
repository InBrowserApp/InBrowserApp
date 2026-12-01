## Tìm đường hồi quy từ các cặp dữ liệu

Dán hai cột từ bảng tính vào ô **Dữ liệu X và Y**, với X ở cột đầu và Y ở cột sau. Mỗi dòng chứa một cặp giá trị. Tách hai giá trị bằng tab, dấu cách hoặc dấu chấm phẩy. Bỏ tiêu đề cột. X là biến dự báo và Y là biến đáp ứng.

Ví dụ sử dụng các cặp `(1, 3)`, `(2, 5)`, `(3, 7)` và `(4, 8)`. Đường hồi quy theo phương pháp bình phương tối thiểu là `ŷ = 1,7x + 1,5`. Hệ số góc `1,7` cho biết Y dự đoán tăng 1,7 đơn vị khi X tăng một đơn vị. Tung độ gốc `1,5` là giá trị Y dự đoán tại `X = 0`.

## Đọc kết quả hồi quy và biểu đồ phân tán

Phương pháp bình phương tối thiểu thông thường chọn đường thẳng sao cho tổng bình phương các phần dư theo chiều dọc là nhỏ nhất. Phần dư bằng giá trị Y quan sát trừ giá trị Y dự đoán. Biểu đồ phân tán thể hiện các điểm quan sát và đường hồi quy trong khoảng giá trị X đã quan sát. So sánh hai phần để xem các điểm bám sát đường thẳng đến mức nào.

R² là tỷ lệ biến thiên quan sát được của Y mà đường hồi quy có tung độ gốc giải thích được. Trong ví dụ này, R² xấp xỉ `0,98`. Nếu mọi giá trị Y đều bằng nhau, đường hồi quy nằm ngang và R² không xác định. Nếu mọi giá trị X đều bằng nhau, mô hình này không có đường hồi quy duy nhất.

## Dự đoán giá trị Y

Nhập **Giá trị X** để tính Y theo phương trình hồi quy. Với `X = 4`, ví dụ cho giá trị Y dự đoán là `8,3`. Giá trị quan sát tại đó là `8`, nên phần dư bằng `−0,3`. Dự đoán ngoài khoảng X đã quan sát là ngoại suy và có thể kém tin cậy hơn.
