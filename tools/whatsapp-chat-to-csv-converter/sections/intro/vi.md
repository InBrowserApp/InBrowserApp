## Xuất cuộc trò chuyện WhatsApp sang Excel hoặc Google Sheets

Mở cuộc trò chuyện trong WhatsApp. Trên Android, nhấn dấu ba chấm rồi chọn **Khác → Xuất cuộc trò chuyện**. Trên iPhone, nhấn tên liên hệ hoặc nhóm rồi chọn **Xuất cuộc trò chuyện**. Chọn **Không kèm phương tiện** để giảm kích thước tệp. Lưu tệp TXT hoặc ZIP và mở tại đây. Xem [hướng dẫn xuất của WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Kiểm tra bản xem trước và tải CSV. Trong Excel, chọn **Dữ liệu → Từ Văn bản/CSV**, UTF-8 và dấu phân cách là dấu phẩy. Trong Google Sheets, nhập tệp CSV. Nhập cột người gửi và tin nhắn dưới dạng văn bản để giữ số điện thoại và số 0 ở đầu.

## Nội dung mỗi hàng

CSV dùng bốn tiêu đề cố định. Đây là ví dụ tin nhắn của Alex lúc 09:30 ngày 14 tháng 5 năm 2026.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Giờ được giữ theo giờ địa phương ghi trong tệp đã xuất. Tùy chọn thứ tự ngày và tháng chỉ xuất hiện khi không thể xác định thứ tự này từ các ngày trong tệp. Ví dụ, `04/05/2026` có thể là ngày 4 tháng 5 hoặc ngày 5 tháng 4. Khi đó, hãy chọn định dạng đã dùng trên điện thoại trước khi tải CSV xuống. Đối chiếu vài hàng đầu với cuộc trò chuyện gốc.

Dấu xuống dòng trong tin nhắn vẫn nằm trong một ô. Thông báo hệ thống không có người gửi để trống ô đó. Văn bản có thể bắt đầu công thức bảng tính được thêm dấu nháy đơn ở đầu. Dùng [trình sửa CSV](../csv-editor/) để kiểm tra hàng hoặc [xóa cột](../csv-column-redactor/) trước khi chia sẻ.

## Tôi có thể chuyển đổi những tệp nào?

Mỗi lần dùng một cuộc trò chuyện đã xuất. ZIP có thể chứa phương tiện nhưng công cụ chỉ đọc văn bản trò chuyện; tham chiếu tệp đính kèm vẫn là văn bản. Công cụ không mở được bản sao lưu mã hóa hay khôi phục tin nhắn đã xóa. Định dạng dấu thời gian bất thường và tiêu đề tin nhắn được dán có thể ảnh hưởng đến cách nhóm dòng.

Việc chuyển đổi diễn ra trong trình duyệt. Tệp tải xuống có thể chứa tin nhắn riêng tư và số điện thoại. Để tìm kiếm cuộc trò chuyện hoặc in một đoạn, mở [trình xem trò chuyện WhatsApp](../whatsapp-chat-viewer/).
