## Cách vẽ biểu đồ hộp từ một dãy số

Dán một cột dữ liệu từ bảng tính hoặc nhập các số cách nhau bằng khoảng trắng, dấu chấm phẩy hoặc dấu xuống dòng. Dùng dấu thập phân theo ngôn ngữ của trang và bỏ dấu phân cách hàng nghìn. Biểu đồ cập nhật khi bạn sửa dữ liệu. Bạn có thể tải tệp SVG để hình vẫn sắc nét khi phóng to hoặc sao chép số liệu thống kê vào báo cáo.

Chẳng hạn, hãy nhập `1 2 3 4 5 6 7 8 20`. Giá trị nhỏ nhất là 1, tứ phân vị thứ nhất là 3, trung vị là 5, tứ phân vị thứ ba là 7 và giá trị lớn nhất là 20. Năm giá trị này tạo thành bộ năm số tóm tắt của mẫu.

## Cách đọc hộp, râu và các giá trị ngoại lệ

Hộp trải từ Q1 đến Q3, bao gồm 50% số liệu ở giữa dãy đã sắp xếp. Chiều rộng của hộp là khoảng tứ phân vị, tính theo công thức `IQR = Q3 − Q1`. Trung vị chia dãy đã sắp xếp thành hai nửa. Nếu Q1 bằng Q3, hộp thu lại thành một vạch.

Giới hạn dưới là `Q1 − 1.5 × IQR` và giới hạn trên là `Q3 + 1.5 × IQR`. Hai râu kéo dài đến giá trị quan sát nhỏ nhất và lớn nhất trong khoảng này, kể cả hai đầu mút. Trong ví dụ trên, IQR bằng 4 và hai giới hạn là −3 và 13. Vì vậy, hai râu kết thúc tại 1 và 8. Số 20 là giá trị ngoại lệ và vẫn là giá trị lớn nhất của mẫu.

Nếu một giá trị ngoại lệ xuất hiện nhiều lần, biểu đồ chỉ vẽ một vòng tròn nhưng vẫn đếm riêng từng lần. Giá trị ngoại lệ có thể là số liệu thực tế. Hãy kiểm tra nguồn dữ liệu trước khi loại bỏ.

## Vì sao các cách tính tứ phân vị có thể cho kết quả khác nhau?

Công cụ sắp xếp dữ liệu theo thứ tự tăng dần, đánh số vị trí từ 0 rồi nội suy tuyến tính tại vị trí `(n − 1) × p`, với `p` lần lượt là 0,25, 0,5 và 0,75. Với dãy `1 2 3 4`, Q1 bằng 1,75. Cách tính này giống hàm QUARTILE.INC trong Excel. Lấy trung vị của nửa dưới và nửa trên có thể cho kết quả khác, nhất là với mẫu nhỏ.
