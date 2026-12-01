## Chuyển các hàng CSV thành câu lệnh SQL INSERT

Dán dữ liệu hoặc mở tệp CSV hay TSV mã hóa UTF-8 từ thiết bị. Chọn SQLite hoặc PostgreSQL, nhập bảng đích rồi chọn **Tạo SQL**. Công cụ đọc dữ liệu phân cách bằng dấu phẩy, dấu chấm phẩy hoặc tab. Bạn có thể tự chọn dấu phân cách nếu công cụ nhận diện sai. Xem trước, sao chép các câu lệnh `INSERT` đã tạo hoặc tải tệp `.sql`. Quá trình chuyển đổi diễn ra ngay trong trình duyệt.

## Khớp dữ liệu với bảng hiện có

Nhập tên bảng đúng như trong cơ sở dữ liệu. Bạn có thể chỉ rõ lược đồ chứa bảng trong trường lược đồ, chẳng hạn `public` trong PostgreSQL. Khi bản ghi đầu chứa tên cột, những tên đó xác định cột nhận dữ liệu từ từng trường. Với tệp không có hàng tiêu đề, hãy tắt tùy chọn đó và sắp xếp các trường theo thứ tự cột của bảng đích. Mọi bản ghi dữ liệu cần có cùng số trường.

## Giữ nguyên văn bản và xử lý trường trống

Công cụ đặt mỗi giá trị trong dấu nháy để biểu diễn dưới dạng văn bản, kể cả các giá trị như `0012`, tên như `O'Connor` và văn bản có dấu xuống dòng. Kiểu dữ liệu của cột đích quyết định cách cơ sở dữ liệu lưu các giá trị này. Với cột văn bản, `0012` giữ nguyên các số 0 ở đầu. Theo mặc định, trường trống trở thành chuỗi rỗng. Bật **Ghi trường trống thành NULL** nếu muốn chèn giá trị SQL `NULL`.
