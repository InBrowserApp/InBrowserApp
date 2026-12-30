## Xuất hộp thư sang bảng tính

Chọn một tệp MBOX để tạo chỉ mục thư có thể tìm kiếm. Bản xem trước hiển thị tối đa mười thư. Tải CSV để lọc toàn bộ hộp thư theo người gửi hoặc tìm mọi thư trả lời có cùng chủ đề. Mỗi thư có một hàng theo thứ tự tệp, kể cả khi nhiều thư thuộc cùng một cuộc trò chuyện.

- **Gmail:** Giải nén kho lưu trữ Google Takeout và chọn tệp `.mbox` trong thư mục Mail.
- **Thunderbird:** Với thư mục MBOX, chọn tệp có tên chẳng hạn `Inbox`. Tệp `Inbox.msf` tương ứng chỉ là chỉ mục.
- **Apple Mail:** Mở thư mục `.mbox` đã xuất và chọn tệp tên `mbox`.

## CSV chứa những gì

Năm tên cột giữ nguyên trong mọi ngôn ngữ. `Date` giữ văn bản tiêu đề và múi giờ. `From` và `To` chứa tên và địa chỉ. `Subject` chứa chủ đề đã giải mã, còn `Message-ID` giúp nhận diện các bản sao của cùng email. Giá trị thiếu được để trống. Ví dụ thư gửi cho hai người có cả hai người nhận trong một ô.

Nhập tệp dưới dạng UTF-8 với dấu phẩy làm dấu phân cách. Chọn cột văn bản để giữ nguyên cách viết ngày. Dấu nháy đơn bảo vệ văn bản có thể bị hiểu là công thức bảng tính. CSV vẫn có thể tiết lộ địa chỉ và chủ đề riêng tư.

Đối chiếu số lượng với từng thư trong ứng dụng email. Dòng phân cách bị hỏng có thể khiến một số thư bị bỏ qua. Công cụ đọc tối đa 64 KiB ở phần đầu mỗi thư.

Nội dung thư và tệp đính kèm không được đưa vào. Để đọc toàn bộ email, dùng [trình xem MBOX](../mbox-viewer/). Với các tệp EML, EMLX hoặc MSG riêng lẻ, dùng [công cụ chuyển email sang CSV](../email-to-csv-converter/).
