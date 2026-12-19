## Cách xóa hàng trùng trong CSV

Dán một vùng bảng tính hoặc mở tệp UTF-8. Kiểm tra dấu phân cách trong bản xem trước, nhất là khi dữ liệu có dấu phẩy thập phân. Nếu cột sai, hãy thay lựa chọn tự động. Tắt tùy chọn hàng đầu là tiêu đề nếu bản ghi đầu là dữ liệu. Dòng trống bị bỏ qua, nhưng ngắt dòng trong dấu nháy thuộc về trường đó.

Toàn bộ hàng so sánh mọi trường. Để tìm đơn hàng hoặc liên hệ lặp, chọn cột và chọn mã đơn hoặc email. Có thể chọn nhiều cột làm khóa kết hợp, như mã đơn và mã hàng. Nếu bất kỳ trường đã chọn nào trống, hàng đó được giữ riêng để tránh gộp các bản ghi không liên quan.

## Nên giữ bản ghi nào?

Giả sử các hàng là `A7,Tea,2`, `B8,Coffee,1` và `A7,Tea,5`. Cả ba khác nhau nếu so sánh toàn hàng. Khớp theo cột đầu và giữ lần cuối sẽ giữ `B8,Coffee,1` rồi `A7,Tea,5`; phần đã xóa có `A7,Tea,2`. Lần cuối theo thứ tự đầu vào, nên hãy kiểm tra thứ tự trước khi cập nhật.

So khớp là chính xác tuyệt đối. Chữ hoa thường, khoảng trắng và số không đầu đều quan trọng; `007` khác `7`. Dùng [trình chỉnh sửa CSV](/vi/tools/csv-editor/) để sửa dữ liệu không nhất quán trước khi so sánh.

## Xem lại và xuất

Chuyển giữa hàng đã giữ và đã xóa để xem trước mười hàng đầu của mỗi nhóm. Sao chép hoặc tải xuống xuất toàn bộ nhóm đang chọn theo thứ tự nguồn, cùng dấu phân cách và tiêu đề tùy chọn. Cách đặt dấu nháy có thể thay đổi. Văn bản giống công thức được giữ nguyên, vì vậy hãy nhập tệp lạ vào bảng tính dưới dạng văn bản.

Xử lý diễn ra trong trình duyệt này. Giới hạn là 256 KiB văn bản UTF-8, 100 cột và 50.000 ô kể cả tiêu đề. Để làm sạch nhiều tệp xuất cùng lúc, hãy [gộp các tệp CSV](/vi/tools/merge-csv-files/) trước.
