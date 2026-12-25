## Cách chia tin nhắn dài theo số ký tự

Dán văn bản và nhập độ dài tối đa cho mỗi phần. Dùng mũi tên để xem và sao chép từng phần. Để lưu tất cả, tải ZIP; các tệp văn bản UTF-8 được đánh số theo thứ tự ban đầu.

Ví dụ, nếu biểu mẫu cho phép 500 ký tự, đặt tối đa là 500. Khi ưu tiên ngắt tại khoảng trắng, một phần có thể kết thúc sớm để giữ nguyên từ tiếp theo. Từ dài hơn giới hạn sẽ bị chia. Tắt tùy chọn để lấp đầy từng phần sát giới hạn nhất có thể.

## Những gì được tính là một ký tự?

**Ký tự hiển thị** đếm các cụm tự vị. Một chữ có dấu kết hợp hoặc emoji gia đình có thể chứa nhiều điểm mã Unicode nhưng vẫn được tính là một. Dấu cách và xuống dòng cũng được tính.

**Đơn vị mã UTF-16** phù hợp với giới hạn độ dài của nhiều biểu mẫu web. Ví dụ 📝 chiếm hai đơn vị. Công cụ không cắt đôi ký tự. Nếu một ký tự vượt giới hạn, hãy tăng giới hạn hoặc đổi cách đếm. Một số trang đếm byte, token hoặc liên kết khác nhau.

## Có thể ghép lại văn bản không?

Các phần giữ nguyên dấu cách và xuống dòng trong ô văn bản. Nối theo thứ tự mà không thêm dấu phân cách để khôi phục văn bản. [Công cụ gộp tệp văn bản](/vi/tools/merge-text-files/) có thể ghép các tệp đã giải nén. Việc xử lý diễn ra trong trình duyệt.
