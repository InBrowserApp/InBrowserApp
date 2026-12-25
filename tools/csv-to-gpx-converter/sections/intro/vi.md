## Cách chuyển tọa độ trong bảng tính sang GPX

Mở tệp CSV hoặc TSV mã hóa UTF-8, hoặc sao chép ô từ Excel hay Google Sheets và dán vào đây. Kiểm tra dấu phân cách, tùy chọn tên cột ở hàng đầu và các cột đã chọn. Mỗi bản ghi không trống trở thành một điểm theo thứ tự ban đầu. Bản xem trước hiển thị tối đa năm điểm. Tải tệp GPX 1.1 đầy đủ để nhập vào thiết bị GPS hoặc ứng dụng bản đồ tương thích.

Ví dụ, dùng tiêu đề `name,lat,lon,ele` theo sau bởi `Start,48.8583,2.2945,35`. Thao tác này tạo điểm tên Start tại 48.8583° Bắc, 2.2945° Đông, ở độ cao 35 mét.

## Điểm đánh dấu, tuyến đường hay vệt đường?

- **Điểm đánh dấu** là các địa điểm độc lập như khu cắm trại hoặc mốc khảo sát.
- **Tuyến đường** cung cấp cho ứng dụng dẫn đường danh sách các điểm dừng theo thứ tự. Ứng dụng quyết định cách di chuyển giữa các điểm.
- **Vệt đường** lưu một đoạn gồm các vị trí liên tiếp. Hãy dùng cho đường đi đã ghi lại. Trình chuyển đổi không thêm đường hoặc điểm trung gian.

## Dùng định dạng tọa độ nào?

Dùng độ thập phân WGS 84. Vĩ độ Nam và kinh độ Tây mang dấu âm. Nếu dùng dấu phẩy thập phân, hãy phân cách các cột bằng tab hoặc dấu chấm phẩy. Cột dấu thời gian tùy chọn chấp nhận giá trị như `2026-05-01T09:30:00Z`, trong đó Z nghĩa là UTC. Nếu biết múi giờ địa phương, hãy ghi cả độ lệch múi giờ. Các ô độ cao, tên và thời gian để trống sẽ được bỏ qua.

Kiểm tra lỗi đầu tiên được báo trước khi xuất. Hàng tiêu đề được tính là hàng 1. Để kiểm tra tệp đã lưu, mở tệp trong [trình xem GPX](/vi/tools/gpx-viewer/). Để lấy lại bảng từ bản ghi hiện có, dùng [GPX sang CSV](/vi/tools/gpx-to-csv-converter/).
