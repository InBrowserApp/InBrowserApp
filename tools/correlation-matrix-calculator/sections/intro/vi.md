## Cách tính ma trận tương quan

Sao chép các cột từ bảng tính, gồm cả tên cột ở hàng đầu. Mỗi hàng là một quan sát, chẳng hạn doanh số và thời tiết cùng ngày. Bỏ ngày tháng, mã định danh và các nhãn khác. Nếu không có tiêu đề, tắt tùy chọn hàng đầu để dùng A, B, C… Nếu dùng dấu phẩy thập phân, hãy phân cách các cột bằng tab hoặc dấu chấm phẩy.

Đọc ô giao nhau của hai biến. Trong sáu ngày ở ví dụ, hệ số tương quan Pearson giữa nhiệt độ và lượng đồ uống lạnh bán ra xấp xỉ **0,951**, còn với đồ uống nóng là **−0,922**. Ma trận đối xứng qua đường chéo chính. Mỗi ô trên đường chéo so sánh một cột với chính nó.

## Chọn Pearson hay Spearman?

**Hệ số r của Pearson** đo mức độ liên hệ tuyến tính. Lấy tổng tích các độ lệch so với trung bình tương ứng theo từng cặp, chia cho căn bậc hai của tích hai tổng bình phương độ lệch. Một giá trị ngoại lai cũng có thể làm thay đổi đáng kể kết quả. Xem biểu đồ phân tán của một cặp biến trong [máy tính hồi quy tuyến tính](../linear-regression-calculator/).

**Hệ số ρ của Spearman** đo mức độ nhất quán của xu hướng tăng hoặc giảm ở một biến khi biến kia tăng. Công thức Pearson được áp dụng cho thứ hạng. Các giá trị bằng nhau nhận thứ hạng trung bình. Khi so sánh với lượng đồ uống lạnh bán ra, hai ngày có nhiệt độ 22 độ đều có hạng 4,5.

## Màu sắc và cỡ mẫu có ý nghĩa gì?

Giá trị gần +1 cho thấy tương quan dương mạnh, gần −1 là tương quan âm mạnh. Hệ số bằng 0 vẫn có thể che giấu quan hệ dạng đường cong. Chỉ dựa vào tương quan thì chưa thể kết luận quan hệ nhân quả.

Mỗi ô chỉ dùng các hàng có đủ hai giá trị và tính lại thứ hạng trên những hàng đó. Thiếu lượt khách của một ngày nên các cặp liên quan chỉ có năm quan sát. Nếu chỉ có hai quan sát và cả hai biến đều thay đổi, hệ số luôn bằng +1 hoặc −1. Hãy kiểm tra **n** trước khi kết luận. Tương quan với cột có giá trị không đổi không xác định.

Sao chép các hệ số vào bảng tính hoặc tải CSV. Tên cột được giữ lại và các giá trị không xác định được để trống. Dùng [công cụ vẽ biểu đồ hộp](../box-plot-maker/) để so sánh độ phân tán của các biến.
