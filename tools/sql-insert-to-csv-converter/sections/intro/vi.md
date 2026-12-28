## Chuyển câu lệnh INSERT sang CSV

Dán một hoặc nhiều câu lệnh `INSERT INTO` hoặc mở tệp SQL mã hóa UTF-8. Quá trình chuyển đổi diễn ra trong trình duyệt mà không cần kết nối với cơ sở dữ liệu. Bản xem trước cập nhật khi bạn chỉnh sửa. Sao chép hoặc tải toàn bộ tệp CSV để kiểm tra dữ liệu khởi tạo trong bảng tính.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Danh sách cột tạo thành hàng tiêu đề. Nếu không có danh sách này, CSV bắt đầu bằng hàng dữ liệu đầu tiên. Hãy dùng cùng tên bảng, tên lược đồ nếu có, thứ tự cột và cách đặt dấu nháy quanh tên định danh trong mọi câu lệnh. Phân cách các câu lệnh bằng dấu chấm phẩy.

## Có thể dùng cú pháp SQL nào?

Dùng dạng đơn giản `INSERT INTO … VALUES` với số thập phân, giá trị logic, `NULL` và chuỗi đặt trong cặp dấu nháy đơn. Để chèn dấu nháy đơn vào chuỗi, hãy gõ hai dấu nháy đơn liên tiếp. Dấu phẩy và ký tự xuống dòng trong chuỗi vẫn nằm trong cùng một trường. Dấu gạch chéo ngược trong chuỗi thông thường được giữ nguyên. Với chuỗi có ký tự thoát của PostgreSQL, công cụ chỉ hỗ trợ hai dấu gạch chéo ngược liên tiếp và dấu nháy đơn có dấu gạch chéo ngược đứng trước. Đặt tên định danh chứa khoảng trắng trong cặp dấu nháy kép hoặc dấu nháy ngược.

Công cụ đọc các hàng có giá trị được ghi trực tiếp. Công cụ không thể chạy truy vấn, tính kết quả của hàm, áp dụng giá trị mặc định hay khôi phục cơ sở dữ liệu từ tệp kết xuất. Hãy xóa các định nghĩa lược đồ và câu lệnh khác trước. Để mở cơ sở dữ liệu SQLite, dùng [Trình xem SQLite](/vi/tools/sqlite-viewer/). Để tạo câu lệnh từ các hàng trong bảng tính, dùng công cụ [Chuyển CSV sang SQL INSERT](/vi/tools/csv-to-sql-insert-converter/).

## NULL, văn bản và công thức bảng tính

Theo mặc định, cả `NULL` trong SQL và chuỗi rỗng đều tạo ra trường trống. Tùy chọn NULL ghi văn bản `NULL` cho các giá trị bị thiếu. Khi đó, kết quả trông giống hệt chuỗi `'NULL'`. CSV không lưu kiểu dữ liệu của cơ sở dữ liệu.

Tính năng bảo vệ khỏi công thức thêm dấu nháy đơn trước văn bản có thể kích hoạt công thức trong bảng tính. Chỉ tắt tính năng này khi bạn tin cậy nguồn dữ liệu và cần văn bản gốc. Hãy nhập các mã định danh vào bảng tính dưới dạng văn bản để giữ nguyên các số 0 ở đầu và các dãy số dài. Bạn có thể dùng [Trình chỉnh sửa CSV](/vi/tools/csv-editor/) để kiểm tra các trường đã xuất.
