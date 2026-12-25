## Bitrate video nào phù hợp với giới hạn kích thước tệp?

Chọn **Bitrate video**, nhập thời lượng và kích thước mục tiêu, rồi đặt tổng bitrate của tất cả các rãnh âm thanh. Sao chép kết quả theo kbps vào cài đặt bitrate trung bình của bộ mã hóa. Với video không tiếng, nhập 0 cho âm thanh.

Ví dụ, video 10 phút có 600 giây. Mục tiêu 150 MB cho phép tổng bitrate 2000 kbps. Nếu âm thanh dùng 128 kbps, video còn **1872 kbps**.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Máy tính làm tròn xuống bitrate video khả dụng đến kbps nguyên. Một byte có tám bit. Ở đây dùng đơn vị thập phân: 1 MB bằng 8000 kilobit, 1 GB bằng 1000 MB và 1 Mbps bằng 1000 kbps.

## Ước tính kích thước tệp trước khi ghi

Chọn **Kích thước tệp** và nhập bitrate trung bình của video và âm thanh. Một giờ video 8 Mbps và âm thanh 128 kbps có kích thước ước tính **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Với video bitrate biến thiên, hãy dùng bitrate trung bình. Chỉ bitrate đỉnh hoặc độ phân giải không thể dự đoán kích thước cuối. Siêu dữ liệu bộ chứa, phụ đề và sự khác biệt giữa các bộ mã hóa có thể khiến tệp xuất vượt giới hạn. Hãy chừa khoảng trống và kiểm tra tệp cuối.

Dùng [Trình xem thông tin đa phương tiện](/vi/tools/media-info-viewer/) để kiểm tra bản ghi có sẵn. Để giảm kích thước tệp đã hoàn thành, dùng [Nén video](/vi/tools/video-compressor/).
