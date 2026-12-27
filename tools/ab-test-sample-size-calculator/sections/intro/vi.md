## Kiểm thử A/B cần bao nhiêu khách?

Dùng tỷ lệ chuyển đổi gần đây cho A. Với B, nhập tỷ lệ tương ứng với thay đổi nhỏ nhất đáng phát hiện. Nếu 10% khách đăng ký và mức tăng tương đối 20% đủ để triển khai, hãy nhập 10 và 12. Hiệu ứng nhỏ nhất có thể phát hiện (MDE) là **2 điểm phần trăm**. Mục tiêu thấp hơn cũng được.

Với mức ý nghĩa 5% và sức mạnh 80%, ví dụ này cần khoảng **3.841 khách mỗi biến thể**, tổng cộng 7.682 khách. Nếu cả hai biến thể có tổng cộng 1.000 khách mới đủ điều kiện mỗi ngày, hãy dành ít nhất 8 ngày để thu nhận. Chỉ đếm mỗi khách một lần. Để trống lượng khách hàng ngày nếu chỉ cần cỡ mẫu.

## Ý nghĩa của sức mạnh và mức ý nghĩa

Với sức mạnh 80%, khoảng 80 trong 100 thử nghiệm tương tự sẽ phát hiện được khác biệt nếu tỷ lệ thực bằng hai giá trị đã nhập. Mức ý nghĩa 5% nghĩa là có khoảng 5 kết quả dương tính giả trong 100 thử nghiệm khi hai tỷ lệ bằng nhau. Tăng sức mạnh, giảm mức ý nghĩa hoặc phát hiện thay đổi nhỏ hơn đều cần nhiều khách hơn.

Ước tính giả định mỗi khách độc lập có một kết quả nhị phân, được phân ngẫu nhiên với tỷ lệ bằng nhau và cỡ mẫu cố định. Hãy dành thời gian để khách chuyển đổi sau khi tham gia và xét đến quy luật lưu lượng hàng tuần. Liên tục xem kết quả và dừng khi lần đầu có giá trị p nhỏ sẽ làm tăng tỷ lệ dương tính giả. Sau khi thu thập đủ số quan sát dự kiến, dùng [công cụ tính ý nghĩa kiểm thử A/B](../ab-test-significance-calculator/).

## Công thức cỡ mẫu cho hai tỷ lệ

Gọi `a` và `b` là hai tỷ lệ, `m = (a + b) / 2`. Với mỗi biến thể, làm tròn biểu thức sau lên số khách nguyên.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Các phân vị chuẩn tắc được lấy tại `1 − α/2` cho z₁ và tại sức mạnh mong muốn cho z₂. Phép xấp xỉ chuẩn hai phía này không hiệu chỉnh tính liên tục. Nếu số chuyển đổi hoặc không chuyển đổi dự kiến ở một nhóm dưới 10, ước tính sẽ không được hiển thị. Để tính độ chính xác của một tỷ lệ khảo sát, dùng [công cụ tính cỡ mẫu khảo sát](../survey-sample-size-calculator/).
