## Camera cần bao nhiêu dung lượng?

Dùng bitrate trung bình của luồng mà NVR hoặc DVR thực sự ghi, gồm âm thanh nếu bật. Độ phân giải và tốc độ khung hình không đủ để dự đoán bitrate. Với camera cùng lịch nhưng khác bitrate, cộng các bitrate rồi chia cho số camera.

Nhập số ngày muốn giữ. Nếu đã có đầu ghi, nhập dung lượng dành cho bản ghi sau khi định dạng, RAID và phần dự trữ để xem thời gian trước khi clip cũ bị ghi đè.

## Ví dụ với bốn camera

Bốn camera mỗi camera 4 Mbps tạo tổng 16 Mbps. Chia tám để đổi bit sang byte. Với 2 MB mỗi giây trong 86.400 giây, một ngày dùng **172,8 GB**. Đơn vị thập phân: 1 TB bằng 1.000 GB.

`GB mỗi ngày = camera × Mbps × giờ × 3.600 ÷ 8.000`

Ghi liên tục 30 ngày cần **5,184 TB** trước phần dự phòng. Với 6 TB sử dụng được, chia 6.000 GB cho 172,8 GB mỗi ngày được khoảng **34,72 ngày**.

## Ghi theo chuyển động thay đổi gì?

Nếu sự kiện chiếm một phần tư ngày, nhập 6 giờ. Cùng các camera đó dùng 1,296 TB trong 30 ngày. Tính cả số giây ghi trước và sau mỗi lần kích hoạt. Kiểm tra vài ngày bận rộn vì chuyển động, nhiễu ảnh ban đêm và mã hóa bitrate thay đổi có thể tăng dung lượng.

Dùng [công cụ xem thông tin media](/vi/tools/media-info-viewer/) để kiểm tra bitrate bản ghi mẫu hoặc [công cụ tính bitrate video](/vi/tools/video-bitrate-calculator/) để ước tính kích thước một clip.
