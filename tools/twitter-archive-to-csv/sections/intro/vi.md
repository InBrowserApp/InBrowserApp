## Cách xuất bài đăng X sang CSV

Yêu cầu bản sao dữ liệu trong phần cài đặt tài khoản X (trước đây là Twitter). Khi tệp sẵn sàng, giải nén ZIP trên thiết bị và mở thư mục `data`. Chọn `tweets.js` hoặc `tweet.js` cũ hơn. Nếu có các tệp như `tweets-part1.js`, hãy chọn chúng cùng lúc.

Xem trước tối đa mười bài rồi tải CSV đầy đủ. Công cụ chỉ đọc các tệp bài đăng được chọn, không cần mật khẩu, tin nhắn trực tiếp hay thư mục phương tiện. Công cụ đọc JSON trong câu lệnh gán của kho lưu trữ mà không thực thi JavaScript.

## Mỗi hàng chứa gì?

Mỗi bài đăng đọc được tạo một hàng. Các cột đầu hiển thị giờ UTC, văn bản lưu trữ, lượt thích và lượt đăng lại. Ví dụ hai tệp có 80 và 20 bài hợp lệ tạo **100 hàng** cùng một hàng tiêu đề. Các hàng theo thứ tự chọn tệp rồi thứ tự trong kho lưu trữ. Bài đăng trùng được giữ lại.

CSV còn có ID và liên kết bài đăng, ngôn ngữ, chi tiết trả lời, hashtag và liên kết web đã mở rộng khi có. Số lượt phản ánh thời điểm xuất. Liên kết ngắn trong văn bản giữ nguyên như bản lưu trữ. Tệp phương tiện và tệp bài dài riêng biệt không được đưa vào. Mục không có ID hoặc trường văn bản hợp lệ được tính là bỏ qua.

## Cách giữ ID dài trong Excel

Nhập tệp UTF-8 dưới dạng dữ liệu phân cách bằng dấu phẩy. Đặt cột ID bài đăng và trả lời thành **Văn bản** trước khi tải. Mở trực tiếp có thể làm tròn số dài. Trường có thể bắt đầu công thức bảng tính có thể được thêm dấu nháy đơn bảo vệ.

Dùng [trình sửa CSV](../csv-editor/) để lọc hàng hoặc [công cụ che cột CSV](../csv-column-redactor/) để xóa cột nhạy cảm trước khi chia sẻ. Cũng hãy kiểm tra thông tin cá nhân trong nội dung bài đăng.
