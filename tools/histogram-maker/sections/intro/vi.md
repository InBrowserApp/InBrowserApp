## Cách vẽ biểu đồ tần số ghép nhóm

Dán một dãy số liệu như kết quả đo, điểm số hoặc thời gian thực hiện. Mỗi số được tính là một quan sát, kể cả khi giá trị đó lặp lại. Bỏ tiêu đề cột và dấu phân cách hàng nghìn. Dùng khoảng trắng, dấu chấm phẩy hoặc dấu xuống dòng để ngăn cách các số.

Biểu đồ tần số ghép nhóm (histogram) chia đoạn từ giá trị nhỏ nhất đến giá trị lớn nhất thành các khoảng có độ rộng bằng nhau. Cột càng cao thì càng nhiều quan sát thuộc khoảng đó. Khoảng trống cho biết nhóm không có quan sát nào. Khác với biểu đồ cột dùng để so sánh các danh mục, thứ tự và khoảng cách trên trục ngang ở đây đều có ý nghĩa về mặt số học.

## Giá trị nằm trên ranh giới thuộc nhóm nào?

Ví dụ có 16 điểm số từ 50 đến 100. Khi chia thành 5 nhóm, mỗi nhóm có độ rộng 10 điểm. Điểm 60 thuộc nhóm thứ hai [60; 70). Nhóm cuối cùng [90; 100] bao gồm cả điểm 90 và 100. Hai điểm này chiếm 2 trong số 16 quan sát, tương ứng 12,5%.

Dấu ngoặc vuông cho biết khoảng có chứa giá trị ở đầu mút đó, còn dấu ngoặc tròn cho biết khoảng không chứa giá trị này. Công cụ tính tần số trước khi làm tròn các cận để hiển thị. Bạn có thể sao chép bảng tần số vào bảng tính hoặc tải biểu đồ dạng SVG để thay đổi kích thước khi đưa vào báo cáo.

## Nên chia thành bao nhiêu nhóm?

Chế độ tự động áp dụng quy tắc Sturges, lấy 1 + log₂(n) rồi làm tròn lên số nguyên, với n là số quan sát. Bạn có thể tự chọn từ 1 đến 50 nhóm. Giảm số nhóm để xem hình dạng tổng thể hoặc tăng số nhóm để phân biệt các đỉnh. Quá ít nhóm có thể che khuất các cụm dữ liệu, còn quá nhiều nhóm có thể khiến biến động ngẫu nhiên trông đáng kể hơn thực tế.

Nếu phân bố có đuôi dài, hãy dùng biểu đồ hộp để kiểm tra trung vị, các tứ phân vị và những giá trị có thể là ngoại lệ.
