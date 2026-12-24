## Hai tọa độ GPS cách nhau bao xa?

Dán từng cặp theo thứ tự **vĩ độ, kinh độ** bằng độ thập phân. Bắc và đông là số dương; dùng dấu trừ cho nam hoặc tây. Ví dụ, gần London là `51.5074, -0.1278`. Khi dùng dấu phẩy thập phân, phân cách hai giá trị bằng dấu chấm phẩy như `51,5074; -0,1278`. Với độ, phút và giây, hãy dùng [công cụ chuyển đổi tọa độ](/vi/tools/dms-coordinate-converter/) trước.

## Khoảng cách trên ellipsoid WGS 84

Phép tính đi theo đường ngắn nhất trên ellipsoid WGS 84, mô hình Trái Đất hơi dẹt ở hai cực. Công thức haversine dùng mặt cầu nên kết quả có thể khác. Khoảng cách không tính độ cao, địa hình hay đường vòng. Tọa độ được giữ trong trình duyệt.

Từ `0, 0` đến `0, 1` dọc xích đạo, khoảng cách khoảng **111,319 km**. Phương vị ban đầu là **90°** và trung điểm là `0, 0.5`. Một dặm quốc tế bằng 1.609,344 mét và một hải lý bằng 1.852 mét.

## Phương vị và trung điểm địa lý

Phương vị ban đầu được đo theo chiều kim đồng hồ từ hướng bắc thật tại điểm xuất phát và có thể thay đổi dọc đường. Đổi chỗ hai điểm để tìm phương vị chiều về. Tại cực, phương vị lấy kinh độ đã nhập làm mốc.

Trung điểm nằm giữa đường đi trên bề mặt. Ví dụ, từ `0, 179` đến `0, -179`, trung điểm nằm trên kinh tuyến 180°. Lấy trung bình kinh độ sẽ đặt điểm ở phía đối diện Trái Đất. Với một số cặp điểm, gồm cả hai điểm đối cực, có thể có nhiều đường ngắn nhất.
