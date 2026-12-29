## Cách xuất lịch sử nghe Spotify sang Excel

Yêu cầu dữ liệu trong phần cài đặt quyền riêng tư của tài khoản Spotify. Dữ liệu tài khoản bao gồm lịch sử phát gần đây. Để lấy các lượt phát cũ hơn, hãy yêu cầu lịch sử phát mở rộng. Mở ZIP đã tải xuống tại đây hoặc chọn cùng lúc các tệp JSON lịch sử. Tên tệp có thể là `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` và `Streaming_History_Audio_2023-2024_0.json`.

Tải CSV xuống và mở bằng Excel hoặc Google Sheets. Nếu mọi thứ nằm trong một cột, hãy nhập tệp với mã hóa UTF-8 và dấu phẩy làm dấu phân cách. Mỗi lượt phát có một hàng riêng, kể cả lượt phát lặp lại và lượt phát bằng không mili giây. Mỗi lần chỉ dùng một bản xuất để tránh đếm hai lần dữ liệu trùng giữa các bản tải xuống.

## Mỗi hàng có nghĩa là gì?

Dấu thời gian cho biết thời điểm kết thúc phát theo UTC. Bản xuất thông thường ghi thời điểm chính xác đến phút. Thời lượng là khoảng thời gian thực tế bạn đã nghe, không phải độ dài cả bài hát. Ví dụ, `90000` mili giây bằng 90 giây. Để so sánh các nghệ sĩ, hãy lọc cột `type` để chỉ giữ `track` và loại podcast. Trong bảng tổng hợp, nhóm theo `artist_or_show`, cộng các giá trị `ms_played` rồi chia cho `3600000` để đổi sang giờ.

## Các trường để trống và quyền riêng tư

Ô sẽ để trống nếu thiếu thông tin hoặc thông tin không đúng định dạng. Các bản ghi thiếu thời điểm kết thúc hợp lệ hoặc số mili giây nguyên không âm sẽ bị bỏ qua. CSV không chứa các trường tài khoản, địa chỉ IP, thiết bị và vị trí. Tuy nhiên, tệp vẫn tiết lộ thói quen nghe, vì vậy hãy kiểm tra trước khi chia sẻ. Dấu nháy đơn bảo vệ văn bản mà bảng tính có thể hiểu là công thức.

Để xem bảng xếp hạng và tổng theo tháng, hãy dùng [Thống kê nghe Spotify](../spotify-listening-stats/). Để lưu sổ làm việc Excel, hãy dùng [CSV sang XLSX](../csv-to-xlsx-converter/).
