## Chuyển dòng thời gian Google Maps sang GPX

Dùng bản xuất dòng thời gian trên điện thoại. Trên Android, tìm Dòng thời gian trong mục Vị trí của Cài đặt.

**iPhone** · Google Maps → Cài đặt → Vị trí và quyền riêng tư / Nội dung cá nhân

Tên trình đơn tùy phiên bản. Mở tệp `Timeline.json` hoặc `location-history.json` thu được tại đây. Công cụ đọc cục bộ mà không yêu cầu bản đồ.

Để trống ngày để dùng toàn bộ tệp, hoặc chọn ngày bắt đầu hay kết thúc và áp dụng phạm vi. Cả hai ngày đều được tính theo UTC. Kiểm tra khoảng thời gian rồi tải hành trình GPX 1.1. Bạn có thể xem trong [trình xem GPX](/vi/tools/gpx-viewer/) hoặc [chuyển sang CSV](/vi/tools/gpx-to-csv-converter/) để dùng trong bảng tính.

## Những vị trí và thời gian nào được đưa vào?

Công cụ đọc mẫu `timelinePath` từ `semanticSegments` hoặc danh sách mục cấp cao nhất. Một số bản xuất lưu điểm như `35.68°, 139.76°` với thời gian riêng; số khác dùng `geo:35.68,139.76` và độ lệch phút tính từ đầu đoạn.

Ví dụ đoạn bắt đầu lúc `2024-03-01T00:55:00+01:00` tương ứng 23:55 UTC ngày 29 tháng 2. Điểm sau đó mười phút là 00:05 UTC ngày 1 tháng 3. Bộ lọc ngày 1 tháng 3 chỉ gồm điểm sau.

## Vì sao hành trình có khoảng trống?

Mỗi đường đi được giữ riêng. Điểm không hợp lệ hoặc bị lọc cũng tạo ngắt đoạn. Lượt ghé thăm, tóm tắt hoạt động và dữ liệu Takeout `Records.json` cũ không được đưa vào. Công cụ không đoán vị trí thiếu hay dựng lại đường giữa các mẫu.

Tệp tải xuống có thể tiết lộ nhà hoặc nơi làm việc. Hãy dùng [công cụ cắt hành trình GPX](/vi/tools/gpx-track-trimmer/) để loại điểm đầu cuối nhạy cảm trước khi chia sẻ.
