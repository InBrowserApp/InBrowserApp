## Mặt hàng nào chiếm phần lớn chi phí tồn kho?

Phân tích ABC hàng tồn kho xếp hạng sản phẩm theo giá trị sử dụng trong cùng một kỳ. Để đánh giá theo năm, nhân lượng sử dụng hằng năm của từng SKU với đơn giá. Nếu giá thay đổi trong năm, hãy cộng chi phí thực tế của các đơn vị đã sử dụng rồi dán tổng đó bên cạnh SKU. Dùng cùng một loại tiền và một hàng cho mỗi SKU.

Sao chép hai hoặc ba cột từ bảng tính. Khi nhập thủ công, viết một mặt hàng trên mỗi dòng, chẳng hạn `P-01;30;20`. Mặt hàng này có giá trị 600. Để phân tích bán hàng, hãy dán từng SKU và doanh thu tương ứng. Doanh thu và chi phí sử dụng trả lời những câu hỏi khác nhau, vì vậy hãy phân tích riêng.

## Cách hoạt động của ngưỡng ABC

Với các giá trị 600, 200, 150 và 50, tổng là 1.000. Hai SKU đầu đạt 80% và tạo thành lớp A. SKU thứ ba nâng tỷ trọng lũy kế lên 95% và thuộc lớp B. 5% cuối thuộc lớp C.

Mục tiêu mặc định 80% và 95% tính theo giá trị, không phải số SKU. Lớp của mỗi nhóm được xác định theo tỷ trọng lũy kế **trước** nhóm đó. Các mặt hàng có cùng giá trị được xếp cùng nhau, vì vậy một lớp có thể vượt mục tiêu hoặc không có mặt hàng. Mặt hàng có giá trị bằng không thuộc lớp C. Việc phân loại dùng giá trị chưa làm tròn.

## Sử dụng danh sách xếp hạng

Lớp A là điểm khởi đầu để kiểm kê và xem xét chi phí thường xuyên hơn. Hãy kiểm tra riêng các phụ tùng quan trọng vì ngay cả phụ tùng giá rẻ cũng có thể làm ngừng sản xuất. Dùng [công cụ tính điểm đặt hàng lại](../reorder-point-calculator/) để quyết định khi nào bổ sung SKU và [công cụ tính EOQ](../eoq-calculator/) để ước tính lượng đặt hàng. Để tạo biểu đồ lũy kế, dán cột SKU và giá trị vào [công cụ tạo biểu đồ Pareto](../pareto-chart-maker/).
