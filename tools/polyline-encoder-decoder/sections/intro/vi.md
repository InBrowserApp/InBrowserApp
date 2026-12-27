## Cách giải mã tuyến đường

Chọn **Giải mã** và dán đường đa tuyến đã mã hóa gốc từ phản hồi tìm đường. Sao chép các tọa độ thu được hoặc kiểm tra hình dạng tuyến trên bản đồ ngoại tuyến. Mỗi dòng ghi vĩ độ trước, kinh độ sau. GeoJSON dùng thứ tự ngược lại. Nếu đã có tuyến GeoJSON, hãy mở trong [Trình xem GeoJSON](../geojson-viewer/).

Ví dụ, [ví dụ của Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=vi) với năm chữ số thập phân được giải mã thành ba điểm:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Để chuyển đổi theo chiều ngược lại, chọn **Mã hóa** và nhập mỗi dòng một cặp tọa độ. Ngăn cách các giá trị bằng dấu phẩy, hoặc dùng dấu chấm phẩy khi dùng dấu phẩy thập phân như `38,5; -120,2`. Các dòng trống được bỏ qua. Thứ tự các điểm ảnh hưởng đến kết quả.

## Nên chọn độ chính xác nào?

Dùng **5** cho định dạng đường đa tuyến mã hóa chuẩn của Google và **6** cho `polyline6` từ các dịch vụ như OSRM. Chuỗi không lưu tùy chọn này. Độ chính xác sai có thể tạo ra tọa độ có vẻ hợp lệ nhưng nhỏ hơn hoặc lớn hơn mười lần. Hãy kiểm tra một điểm đã biết trước khi sử dụng kết quả.

Khi mã hóa, tọa độ được làm tròn theo độ chính xác đã chọn và lưu mức thay đổi giữa các điểm liên tiếp. Giải mã không thể khôi phục các chữ số đã mất do làm tròn. Bản đồ nối các điểm mà không tra cứu đường hay gửi tọa độ đến máy chủ bản đồ.

## Tại sao không giải mã được đường đa tuyến?

Dấu gạch chéo ngược trong chuỗi JSON xuất hiện dưới dạng `\\`. Hãy phân tích cú pháp JSON trước, rồi dán giá trị thực với một dấu gạch chéo ngược cho mỗi cặp ký tự thoát. Không đưa dấu ngoặc kép hoặc giá trị đã mã hóa URL vào. Công cụ này xử lý đường đa tuyến hai chiều kiểu Google, không hỗ trợ HERE Flexible Polyline.

Để tạo vết GPX, hãy thêm tiêu đề cột vĩ độ và kinh độ rồi dùng [Trình chuyển CSV sang GPX](../csv-to-gpx-converter/).
