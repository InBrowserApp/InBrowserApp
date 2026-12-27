## Cách đo lượng sợi được cấp

Sau khi thay bánh răng dẫn hoặc bộ đùn, kiểm tra máy kéo sợi bao xa khi yêu cầu chiều dài đã biết. Đọc E-steps mỗi mm trong Marlin hoặc `rotation_distance` trong cấu hình bộ đùn Klipper. Giữ nguyên tỷ số truyền và microstep khi kiểm tra.

Làm theo hướng dẫn máy để cấp sợi chậm. Đánh dấu đủ xa cửa vào để dấu vẫn nhìn thấy. Đo từ cửa vào đến dấu trước và sau khi cấp. Nếu đã biết chiều dài di chuyển, chọn chiều dài thực tế. Đo sợi đầu vào, không đo sợi ra khỏi đầu phun.

Ví dụ yêu cầu 100 mm. Nếu dấu chuyển từ 120 mm sang 24 mm, lượng cấp thực tế là `120 − 24 = 96 mm`, thiếu 4 mm hay 4%.

## Vì sao Marlin và Klipper điều chỉnh ngược nhau

- **Marlin** lưu số bước cần để đi một milimét. Nhân giá trị hiện tại với lượng yêu cầu chia lượng thực tế. Ví dụ `93 × 100 / 96 = 96.875` bước mỗi mm.
- **Klipper** dùng quãng đường mỗi vòng quay. Nhân giá trị hiện tại với lượng thực tế chia lượng yêu cầu. Ở đây `22.68 × 96 / 100 = 21.7728`, làm tròn ba chữ số thành `21.773`.

Công cụ chỉ sao chép số với dấu chấm thập phân và không kết nối máy in. Làm theo tài liệu firmware để áp dụng rồi kiểm tra lại. Xem [hướng dẫn rotation distance của Klipper](https://www.klipper3d.org/Rotation_Distance.html).

## Khi nào cần đo lại

Nếu số đo thay đổi giữa các lần, kiểm tra bánh răng trượt, lực cản cuộn hoặc tắc một phần trước khi hiệu chuẩn. Lượng cấp ổn định vẫn có thể in kém nếu hệ số dòng chảy của slicer sai hoặc hotend không làm nóng chảy sợi đủ nhanh. Kiểm tra riêng [lưu lượng thể tích](/vi/tools/3d-printing-flow-rate-calculator/). Để chuẩn bị lần in tới, hãy [ước tính sợi còn trên cuộn](/vi/tools/remaining-filament-calculator/).
