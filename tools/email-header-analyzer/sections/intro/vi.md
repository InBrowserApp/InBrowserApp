## Sao chép phần đầu email gốc

Mở nguồn thư và sao chép toàn bộ phần đầu thư hoặc mở tệp EML đã lưu. Trong Gmail, chọn **Hiện thư gốc** trong trình đơn Tuỳ chọn khác của thư. Outlook hiển thị tiêu đề Internet trong chi tiết thư. Công cụ lấy phần đầu thư và xử lý ngay trong trình duyệt. Xem hướng dẫn của [Gmail](https://support.google.com/mail/answer/29436?hl=en) và [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Đọc đường chuyển thư SMTP

Máy chủ thư thêm trường `Received` lên đầu thư khi nhận thư. Dòng thời gian đảo ngược thứ tự các trường này để chặng được ghi nhận sớm nhất xuất hiện trước. Mỗi chặng hiển thị máy chủ gửi, máy chủ nhận, giao thức nếu có và thời điểm ghi nhận theo UTC. Mở **Trường Received** để đối chiếu thông tin đã phân tích với trường gốc. Xem [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) và [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Hiểu độ trễ giữa các chặng

Độ trễ là chênh lệch giữa hai thời điểm ghi nhận liền nhau. Trong ví dụ, máy chủ chuyển tiếp gửi và máy chủ chuyển tiếp nhận ghi nhận thư cách nhau 42 giây. Chỗ thiếu mốc thời gian sẽ để trống. Nếu một mốc sớm hơn chặng ngay trước, hãy kiểm tra xem đồng hồ giữa các máy chủ có bị lệch không. Phần đầu thư mô tả đường đi được ghi lại trong bản sao này. Xem nhật ký của nhà cung cấp email để xác nhận thư chậm ở đâu hoặc đã vào hộp thư đến hay chưa.
