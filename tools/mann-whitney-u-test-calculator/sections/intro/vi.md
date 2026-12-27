## Khi nào dùng kiểm định Mann–Whitney U

Kiểm định Mann–Whitney U, còn gọi là kiểm định tổng hạng Wilcoxon, so sánh hai mẫu độc lập dựa trên thứ tự quan sát. Ví dụ, so sánh điểm hài lòng của hai nhóm khách hàng. Nhập mỗi câu trả lời một lần, kể cả điểm trùng nhau. Dùng cùng một thang đo cho cả hai nhóm.

Giả thuyết không là hai nhóm đến từ cùng một phân phối. Kiểm định nhạy với xu hướng một nhóm có giá trị lớn hơn. Muốn diễn giải sự khác biệt là dịch chuyển trung vị, hình dạng và độ phân tán của hai phân phối phải tương tự. Giá trị p lớn không chứng minh hai nhóm tương đương.

## Đọc U và kích thước hiệu ứng

Thử A = `5 7 8 9 10` và B = `1 2 3 4 6`. Trong 25 cặp gồm một quan sát từ mỗi nhóm, A lớn hơn ở 24 cặp. Máy tính cho **U(A) = 24**, **U(B) = 1**, giá trị p hai phía khoảng **0.01587** và tương quan nhị phân theo hạng **0.92**.

Mỗi cặp bằng nhau đóng góp nửa điểm cho mỗi nhóm. Một số bảng chỉ báo cáo U nhỏ hơn. Ở đây dấu của `2 × U(A) / (nA × nB) − 1` cho biết hướng hiệu ứng. Giá trị dương cho thấy điểm A có xu hướng cao hơn. Chọn giả thuyết một phía trước khi xem kết quả.

## Cách tính giá trị p

Với tổng số quan sát không quá 40, máy tính gộp thứ hạng, gán hạng trung bình cho các giá trị bằng nhau và đếm mọi cách phân nhóm có kích thước ban đầu. Giá trị p hai phía bằng hai lần xác suất đuôi nhỏ hơn, bao gồm cả trường hợp bằng, và tối đa bằng 1. Phần mềm khác có thể xử lý giá trị bằng nhau khác đi.

Với mẫu lớn hơn, máy tính dùng xấp xỉ chuẩn có điều chỉnh hạng bằng nhau và hiệu chỉnh liên tục 0,5. Hãy thận trọng nếu một nhóm nhỏ hoặc nhiều quan sát cùng hạng. Nếu mọi quan sát đều bằng nhau, thứ hạng không có biến thiên.

Để so sánh trung bình độc lập, xem [kiểm định t hai mẫu](../two-sample-t-test-calculator/). Với các phép đo lặp trên cùng người, cân nhắc [kiểm định t ghép cặp](../paired-t-test-calculator/) nếu các hiệu gần phân phối chuẩn, hoặc kiểm định dấu hạng Wilcoxon nếu phân phối các hiệu đối xứng.
