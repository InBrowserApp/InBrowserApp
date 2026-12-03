## Xem trước nhãn vận chuyển ZPL trước khi in

ZPL (Zebra Programming Language) là ngôn ngữ mô tả nội dung cần in trên máy in nhiệt, gồm văn bản, mã vạch và hình ảnh. Mở tệp `.zpl` hoặc `.txt` do hệ thống vận chuyển hay kho hàng xuất ra, hoặc dán mã trực tiếp. Chọn **Dùng mẫu** để thử nhãn vận chuyển khổ 4 × 6 inch. Tệp và nhãn của bạn được xử lý ngay trong trình duyệt.

## Chọn đúng khổ nhãn và DPI của máy in

Nhập chiều rộng và chiều cao của nhãn trên cuộn theo inch hoặc milimét, chọn độ phân giải máy in rồi chọn **Xem trước nhãn**. Ví dụ, nhãn 4 × 6 inch ở 203 DPI tương ứng với 812 × 1.218 điểm in. ZPL xác định vị trí theo điểm in, vì vậy cùng một đoạn mã có thể chiếm diện tích khác ở 300 DPI.

Kiểm tra xem mã vạch và chữ có nằm gọn trong vùng nhãn màu trắng không. Nếu nội dung chạm mép, hãy kiểm tra khổ nhãn và độ phân giải đã chọn, rồi xem lại các lệnh như `^FO` (điểm gốc của trường), `^PW` (chiều rộng in) và `^LL` (chiều dài nhãn). Nhãn dùng phông chữ, hình ảnh hoặc mẫu định dạng chỉ có trên máy in có thể trông khác trong bản xem trước.

## Chuyển ZPL sang PDF đúng khổ nhãn

Sau khi kiểm tra bản xem trước, chọn **Tải PDF xuống**. Mỗi nhãn nằm trên một trang PDF theo đúng kích thước bạn đã nhập. Khi in PDF, chọn **Kích thước thực** hoặc **100%** để giữ nguyên kích thước. Nếu tệp có nhiều nhãn, hãy dùng các nút điều hướng để kiểm tra từng nhãn trước khi tải xuống.
