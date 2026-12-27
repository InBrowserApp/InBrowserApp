## Nên giữ bao nhiêu tồn kho an toàn?

Tồn kho an toàn là lượng hàng bổ sung cho một mặt hàng để phòng nhu cầu tăng hoặc giao hàng chậm. Dùng cùng đơn vị và đo nhu cầu cùng thời gian chờ trên cùng cơ sở thời gian, chẳng hạn ngày theo lịch. Tính cả những ngày không có nhu cầu. Doanh số khi hết hàng có thể thấp hơn nhu cầu thực tế.

## Phương pháp tối đa và trung bình

Lấy lượng hàng cần thiết nếu nhu cầu ngày cao nhất kéo dài suốt thời gian giao hàng dài nhất trừ nhu cầu dự kiến trong thời gian chờ.

`Tồn kho an toàn = nhu cầu ngày tối đa × thời gian chờ tối đa − nhu cầu ngày trung bình × thời gian chờ trung bình`

Ví dụ, một cửa hàng bán trung bình 40 đơn vị mỗi ngày, cao nhất là 60. Thời gian giao hàng trung bình là 9 ngày và tối đa 12 ngày. Lượng dự trữ là `60 × 12 − 40 × 9 = 360` đơn vị. Cộng 360 đơn vị nhu cầu dự kiến, điểm đặt hàng lại là 720. Phương pháp này có thể ước tính dư quá cao nếu các mức cực đại hiếm khi trùng nhau và không đảm bảo mức dịch vụ.

## Tồn kho an toàn theo mức dịch vụ

Mức dịch vụ chu kỳ 95% nhằm đạt khoảng 95 trong 100 chu kỳ bổ sung không bị hết hàng. Tỷ lệ đáp ứng đo tỷ phần số lượng được cung cấp ngay. Máy tính dùng phép xấp xỉ phân phối chuẩn một phía.

`Tồn kho an toàn = z × √(L × σD² + D² × σL²)`

`D` là nhu cầu trung bình hàng ngày và `L` là thời gian chờ trung bình tính bằng ngày. Dùng [máy tính độ lệch chuẩn](../standard-deviation-percentile-calculator/) cho `σD` của nhu cầu hàng ngày và `σL` của thời gian giao hàng. Với thời gian chờ cố định 9 ngày, độ lệch chuẩn nhu cầu hàng ngày là 8 và mục tiêu 95%, lượng dự trữ khoảng `1.645 × 8 × √9`, làm tròn lên thành 40 đơn vị.

Mô hình giả định nhu cầu hàng ngày độc lập với nhau, có trung bình ổn định và thời gian chờ độc lập với nhu cầu. Kiểm tra kết quả với tình trạng thiếu hàng thực tế, đặc biệt với hàng theo mùa hoặc ít bán. Khi theo dõi liên tục, so sánh vị thế tồn kho với [điểm đặt hàng lại](../reorder-point-calculator/). Để xác định lượng đặt hàng, dùng [máy tính EOQ](../eoq-calculator/).
