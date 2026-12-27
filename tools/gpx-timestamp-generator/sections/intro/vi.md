## Cách thêm dấu thời gian vào vệt đường GPX

Vệt đường vẽ trong trình sửa bản đồ có thể có vị trí nhưng không có thời gian. Để xem trước chuyến đi trong ứng dụng phát lại, mở tệp GPX, đặt giờ bắt đầu UTC và nhập tốc độ trung bình hoặc tổng thời lượng. Kiểm tra giờ kết thúc ước tính rồi tải tệp mới. Dấu thời gian chỉ là mô phỏng và không thể khôi phục chuyến đi đã ghi.

Ví dụ, vệt đường 6 km với tốc độ 12 km/h mất 30 phút. Bắt đầu lúc 09:00 UTC thì điểm cách 2 km có giờ 09:10 và kết thúc lúc 09:30. Nhập 30 phút cho cùng kết quả.

## Thời gian được phân bổ thế nào?

Mỗi điểm nhận phần thời gian đã trôi qua tỷ lệ với quãng đường đã đi đến điểm đó. Khoảng cách theo cung tròn lớn giữa các điểm liên tiếp, bỏ qua độ cao. Các điểm gần nhau có khoảng thời gian nhỏ hơn. Các vị trí trùng nhau có thể cùng dấu thời gian và thời gian được làm tròn đến mili giây.

Các vệt đường và đoạn được xử lý theo thứ tự trong tệp. Đoạn mới bắt đầu khi đoạn trước kết thúc, không cộng khoảng cách qua chỗ ngắt. Ước tính không gồm dừng nghỉ hay thay đổi tốc độ.

## Tệp thay đổi những gì?

Tệp tải xuống thêm hoặc thay thời gian tại mỗi điểm vệt đường (`trkpt`) và giữ độ cao, phần mở rộng, tuyến đường và điểm định vị. Tệp gốc vẫn ở trên thiết bị. Bản sao vẫn chứa dữ liệu vị trí. Để xóa các đoạn riêng tư, dùng [công cụ cắt hành trình GPX](../gpx-track-trimmer/).

Nếu khoảng thời gian trong vệt đường đã chính xác nhưng đồng hồ sai, dùng [công cụ dịch thời gian GPX](../gpx-time-shifter/) để giữ các khoảng đó.
