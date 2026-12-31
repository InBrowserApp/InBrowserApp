## Tạo lịch sinh nhật từ danh bạ

Xuất danh bạ dưới dạng tệp **vCard (.vcf)**. Mở tệp tại đây để xem các ngày sinh theo thứ tự tháng và ngày. Bỏ chọn những người bạn không muốn đưa vào lịch rồi tải tệp ICS. Với mỗi người được chọn, công cụ tạo một sự kiện cả ngày lặp lại hằng năm. Lịch vẫn hiển thị bạn ở trạng thái rảnh trong thời gian đó.

Ví dụ, nếu Alex sinh ngày 5 tháng 3, lịch sẽ có một sự kiện vào ngày 5 tháng 3 hằng năm. Lịch chỉ dùng tên hiển thị của liên hệ cùng ngày và tháng sinh. Tệp không chứa năm sinh, tuổi, số điện thoại, địa chỉ email hay ghi chú.

## Công cụ nhận dạng những định dạng ngày sinh nào?

Công cụ đọc trường **BDAY** đầu tiên của mỗi liên hệ. Các định dạng được hỗ trợ gồm `1990-03-05`, `19900305` và các ngày không có năm như `--0305` hoặc `--03-05`. Nếu thiếu tên hiển thị, công cụ sẽ dùng họ và tên. Liên hệ không có tên hoặc không có ngày sinh hợp lệ sẽ bị bỏ qua. Các thẻ liên hệ trùng nhau vẫn được giữ riêng.

Chuỗi sự kiện bắt đầu từ năm nay. Sinh nhật ngày 29 tháng 2 bắt đầu ngay trong năm nay nếu đây là năm nhuận, nếu không thì bắt đầu từ năm nhuận tiếp theo. Sự kiện chỉ lặp lại vào năm nhuận và không chuyển sang ngày 28 tháng 2 hay ngày 1 tháng 3.

## Nhập ngày sinh vào lịch

Nhập tệp đã tải xuống vào Lịch Google, Lịch Apple hoặc Outlook. Bạn nên tạo một lịch riêng cho sinh nhật để dễ thay danh sách sau này. Nếu nhập tệp hai lần, bạn có thể tạo ra các sự kiện trùng nhau. Việc nhận thông báo tùy thuộc vào cài đặt lịch.

Tệp chỉ lưu thông tin tại thời điểm chuyển đổi. Nếu sau này bạn sửa danh bạ, lịch sẽ không tự cập nhật. Bạn có thể kiểm tra tệp bằng [trình xem tệp lịch ICS](../ics-calendar-viewer/) hoặc [gộp các tệp VCF](../vcf-merger/) trước khi chuyển đổi.
