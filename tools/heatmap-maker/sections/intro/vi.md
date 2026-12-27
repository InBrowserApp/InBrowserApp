## Tạo bản đồ nhiệt từ bảng tính như thế nào?

Sao chép một vùng ô hình chữ nhật và dán vào phần Dữ liệu bảng. Nếu hàng đầu và cột đầu chứa tên, hãy sao chép cả hai. Nếu bảng chỉ gồm các số, hãy tắt cả hai tùy chọn tên. Tương tự định dạng có điều kiện trong bảng tính, bản đồ nhiệt tô màu mà vẫn giữ nguyên giá trị và vị trí của từng ô. Để tổng hợp các bản ghi thành bảng trước, hãy dùng [công cụ tạo PivotTable](../pivot-table-generator/).

Giữ lại dấu phân cách ở hai bên ô trống. Ví dụ, `A;12;;0` cho biết cửa hàng A có giá trị 12, tiếp đến là một quan sát bị thiếu và cuối cùng là giá trị 0 đã được ghi nhận. Ô thiếu dữ liệu được đánh dấu bằng gạch chéo và không ảnh hưởng đến phạm vi thang màu.

## Nên chọn thang màu nào?

Chọn Toàn bảng để so sánh các số đo có cùng đơn vị. Giá trị nhỏ nhất có màu nhạt nhất và giá trị lớn nhất có màu đậm nhất. Nếu phạm vi từ 10 đến 50 thì giá trị 30 nằm chính giữa thang màu.

Chọn Từng hàng để tìm ngày có giá trị cao hoặc thấp ở mỗi cửa hàng. Chọn Từng cột để so sánh các cửa hàng trong cùng một ngày. Nếu một hàng có giá trị từ 10 đến 50 và hàng khác từ 20 đến 100 thì khi tô màu theo hàng, giá trị 30 ở hàng đầu và 60 ở hàng sau có cùng màu giữa thang. Hàng hoặc cột có các giá trị bằng nhau cũng dùng màu giữa thang.

## Làm sao để thể hiện mức tăng và giảm?

Chọn Lấy 0 làm tâm khi so sánh các chênh lệch có dấu. Giá trị âm có màu cam và giá trị dương có màu xanh dương. Hai đầu thang màu cách đều 0. Nếu giá trị nhỏ nhất là −8 và lớn nhất là 12, chú giải sẽ chạy từ −12 đến 12.

Hiện số để so sánh chính xác hoặc ẩn số để dễ quan sát xu hướng. Bảng dưới biểu đồ vẫn giữ các số liệu gốc. Tải PNG để đưa vào bài thuyết trình hoặc SVG để chỉnh sửa.
