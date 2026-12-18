## Sao chép chữ kiểu vào hồ sơ hoặc tin nhắn

Thay ví dụ bằng tên ngắn, tiểu sử hoặc chú thích. So sánh bản xem trước và sao chép kiểu bạn thích. Ví dụ, `Mia 24` thành `𝐌𝐢𝐚 𝟐𝟒` ở kiểu in đậm hoặc `Ⓜⓘⓐ ②④` ở kiểu khoanh tròn. Dán vào ứng dụng đích và kiểm tra hiển thị trước khi đăng.

Mỗi kiểu thay chữ thông thường bằng ký tự Unicode. Các ký tự này vẫn giữ nguyên trong ô văn bản thuần, không cần cài phông chữ. Để tạo biểu ngữ lớn từ nhiều ký tự nhỏ, hãy thử [công cụ tạo ASCII art](/vi/tools/ascii-art-generator/).

## Những ký tự nào thay đổi?

Công cụ tạo kiểu cho A–Z và a–z. Các kiểu in đậm, nét đôi, khoanh tròn, không chân đậm, đơn cách và toàn chiều rộng cũng đổi chữ số. Kiểu chữ viết tay giữ nguyên `24` trong `Mia 24`. Chỉ những kiểu làm thay đổi đầu vào mới xuất hiện.

Chữ có dấu, các hệ chữ khác, dấu câu, emoji và ngắt dòng được giữ nguyên. Giới hạn là 280 điểm mã Unicode; một emoji có thể chứa nhiều điểm mã. Ứng dụng đích có thể đếm ký tự theo cách khác.

## Khi nào nên giữ văn bản thuần

Một số thiết bị hiện ô vuông khi thiếu ký tự. Công cụ tìm kiếm có thể xử lý chữ cách điệu khác đi, còn trình đọc màn hình có thể đọc từng ký hiệu toán học. Hãy giữ thông tin quan trọng, liên kết và nhãn trợ năng ở dạng văn bản thuần.

Để khôi phục chữ thông thường, hãy thử NFKC trong [công cụ chuẩn hóa Unicode](/vi/tools/unicode-normalizer/). Kiểm tra kết quả vì phép này cũng thay đổi các ký tự tương thích khác, gồm một số phân số.
