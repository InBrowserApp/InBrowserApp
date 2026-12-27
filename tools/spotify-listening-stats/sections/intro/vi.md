## Cách lấy lịch sử nghe Spotify

Trong tài khoản Spotify, mở phần cài đặt quyền riêng tư và yêu cầu tải dữ liệu. Dữ liệu tài khoản bao gồm lịch sử phát gần đây. Chọn nhật ký nghe trực tuyến mở rộng để lấy dữ liệu những năm trước. Khi bản tải xuống sẵn sàng, mở ZIP tại đây hoặc chọn các tệp JSON nhạc cùng lúc. Tên tệp thường gặp gồm `StreamingHistory_music_0.json` hoặc `Streaming_History_Audio_2023-2024_0.json`.

Mỗi lần chỉ dùng một bản xuất. Các bản tải xuống trùng thời gian có thể đếm cùng một lượt phát hai lần. Tệp có thể chứa địa chỉ IP và thông tin thiết bị. Công cụ đọc tệp trong trình duyệt mà không kết nối với tài khoản của bạn.

## Khám phá lịch sử nghe theo năm

Chọn năm để xem tổng theo tháng và tối đa mười nghệ sĩ cùng mười bài hát xếp theo thời gian nghe. Chọn tất cả các năm để so sánh tổng theo năm. Sao chép bản tóm tắt của khoảng thời gian đã chọn để lưu bên ngoài trình duyệt.

Thời gian lấy từ `msPlayed` hoặc `ms_played`. Nghe một bài trong 90 giây rồi nghe thêm 30 giây sau đó được tính là hai lượt phát và hai phút. Bài hát được nhóm theo nghệ sĩ và tên, nên các bản ghi có cùng nghệ sĩ và tên sẽ chung một mục.

## Vì sao tổng có thể khác Spotify Wrapped

Mọi lượt phát có thời gian lớn hơn không đều được tính, kể cả bài bị bỏ qua sau vài giây. Toàn bộ thời lượng được tính vào tháng kết thúc phát theo UTC. Bài hát kết thúc ngay sau nửa đêm ngày 1 tháng 1 theo UTC được tính vào năm mới. Wrapped có thể dùng khoảng báo cáo và quy tắc đếm khác.

Báo cáo loại trừ tập podcast, sách nói và bản ghi thiếu ngày hợp lệ, thời lượng dương, nghệ sĩ hoặc tên bài hát. Để xem bảng tính theo từng hàng, mở tệp lịch sử trong [Trình chuyển JSON → CSV](../json-to-csv-converter/). Để xem danh sách phát đã lưu, dùng [Công cụ chuyển M3U sang CSV](../m3u-to-csv-converter/).
