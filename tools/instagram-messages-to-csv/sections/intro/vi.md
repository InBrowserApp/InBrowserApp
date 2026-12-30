## Cách xuất tin nhắn Instagram sang CSV

Trong Trung tâm tài khoản, mở **Thông tin và quyền của bạn** và yêu cầu xuất vào thiết bị cho trang cá nhân Instagram cần dùng. Chọn tin nhắn, kiểm tra khoảng ngày và chọn **JSON**. Không thể chuyển đổi bản tải HTML tại đây.

Mở ZIP hoặc giải nén rồi chọn cùng lúc các tệp được đánh số của một cuộc trò chuyện. Tìm đường dẫn như `messages/inbox/alex_123/message_1.json`. Chọn cả `message_2.json` và các phần tiếp theo nếu có. Tránh các bản xuất chồng lặp vì tin nhắn trùng vẫn được giữ lại.

## Mỗi hàng chứa gì?

Một tin nhắn tạo thành một hàng. Ví dụ `timestamp_ms` là `1704067200000` sẽ thành `2024-01-01T00:00:00.000Z`. Sắp xếp cột UTC để đọc theo thời gian. Lọc theo cuộc trò chuyện hoặc tệp nguồn để phân biệt các đoạn chat cùng tiêu đề.

Ảnh có thể có ô tin nhắn trống và đường dẫn trong cột phương tiện. Liên kết chia sẻ và đường dẫn phương tiện được giữ dưới dạng văn bản. Hãy giữ kho lưu trữ gốc để có các tệp thực tế. Bản ghi thiếu người gửi hoặc dấu thời gian hợp lệ được đếm riêng. Công cụ không thể khôi phục tin nhắn đã xóa.

## Kiểm tra bản xem trước trước khi chia sẻ

Một số bản xuất lưu byte UTF-8 dưới dạng ký tự Latin-1. Nếu thấy `cafÃ©` thay vì `café`, hãy bật sửa văn bản. Tắt tùy chọn để giữ nguyên chuỗi gốc. CSV UTF-8 đặt các trường trong dấu ngoặc kép và thêm dấu nháy đơn trước nội dung có thể là công thức bảng tính.

Việc chuyển đổi diễn ra trên thiết bị. Xóa thông tin riêng tư bằng [công cụ che cột CSV](../csv-column-redactor/) trước khi chia sẻ. Để so sánh các tài khoản bạn theo dõi, dùng [công cụ kiểm tra người theo dõi Instagram](../instagram-followers-checker/).
