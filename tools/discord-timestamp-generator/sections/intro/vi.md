## Cách thêm dấu thời gian vào tin nhắn Discord

Chọn múi giờ của sự kiện và nhập ngày giờ tại đó. Sao chép thẻ và dán trực tiếp vào tin nhắn, không dùng dấu huyền. Bản xem trước dùng múi giờ của thiết bị. Discord hiển thị cùng một thời điểm theo múi giờ và ngôn ngữ của từng người đọc, vì vậy ngày có thể lệch một ngày.

## Nên dùng định dạng dấu thời gian Discord nào?

Với thông báo sự kiện, hãy kết hợp ngày giờ đầy đủ với bộ đếm ngược. Ví dụ, `<t:1767225600:F>` và `<t:1767225600:R>` đều chỉ 00:00 UTC ngày 1 tháng 1 năm 2026. Thẻ đầu hiển thị thứ, ngày và giờ. Thẻ thứ hai thay đổi khi sự kiện đến gần và hiển thị thời gian đã trôi qua sau đó.

[Các kiểu dấu thời gian Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) phân biệt chữ hoa và chữ thường. Dùng `t` hoặc `T` cho giờ, `d` hoặc `D` cho ngày, `f` hoặc `F` cho ngày có tên tháng và giờ, `s` hoặc `S` cho ngày dạng số và giờ. Cách diễn đạt và làm tròn trong bản xem trước chỉ mang tính gần đúng.

## Tại sao giờ hiển thị có vẻ sai?

Discord dùng số giây Unix nguyên. Dán mili giây sẽ thêm ba chữ số. Kiểm tra số hiện có bằng [công cụ chuyển đổi dấu thời gian Unix](/vi/tools/unix-timestamp-converter/). Vào ngày đồng hồ lùi lại, cùng một giờ địa phương có thể xuất hiện hai lần. Chọn độ lệch UTC mong muốn trước khi sao chép. Dùng [công cụ lên lịch họp](/vi/tools/meeting-time-planner/) để tìm giờ phù hợp với nhiều thành phố.
