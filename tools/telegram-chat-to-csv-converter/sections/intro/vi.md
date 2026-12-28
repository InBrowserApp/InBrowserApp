## Cách xuất cuộc trò chuyện Telegram sang CSV

Trong Telegram Desktop, mở cuộc trò chuyện, dùng menu ba chấm và chọn “Xuất lịch sử chat”. Chọn định dạng JSON. Bạn có thể bỏ chọn tệp phương tiện nếu chỉ cần văn bản tin nhắn. Khi xuất xong, mở `result.json` tại đây.

Nếu bản xuất tài khoản có nhiều cuộc trò chuyện trong `chats.list`, hãy chọn một cuộc. Bản xem trước và tệp tải xuống chỉ gồm cuộc trò chuyện đó. Mở tệp UTF-8 trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/) hoặc [chuyển CSV sang Excel](/vi/tools/csv-to-xlsx-converter/).

## Mỗi hàng chứa những gì?

Một tin nhắn có thể chứa văn bản thuần và các đoạn có định dạng. Ví dụ `["Meet at ", {"type":"bold","text":"10"}]` trở thành `Meet at 10` trong một ô. CSV giữ dấu xuống dòng và văn bản liên kết hiển thị, bỏ định dạng và không tải tệp được liên kết.

Mỗi hàng gồm ID cuộc trò chuyện và tin nhắn, ngày gốc, người gửi, nội dung và ID phản hồi hoặc đường dẫn tệp phương tiện. Sự kiện dịch vụ ghi người thực hiện và hành động. Ảnh không có chú thích có thể có đường dẫn nhưng không có văn bản. Ngày giữ nguyên như bản xuất, không đổi múi giờ.

## Vì sao một số bản ghi bị bỏ qua?

Các mục thiếu ID tin nhắn hoặc ngày, hoặc có loại tin nhắn không được nhận diện, sẽ bị bỏ qua. Bảng tính không gồm danh bạ tài khoản, nhưng tên, ID và đường dẫn tệp vẫn có thể nhận diện người dùng. Hãy [che các cột nhạy cảm](/vi/tools/csv-column-redactor/) trước khi chia sẻ. Giá trị có thể chạy như công thức bảng tính được thêm dấu nháy đơn ở đầu.
