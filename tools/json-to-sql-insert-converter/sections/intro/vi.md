## Chuyển phản hồi API thành hàng SQL

Dán đối tượng JSON hoặc mảng đối tượng, hoặc mở tệp UTF-8. Chọn cơ sở dữ liệu sẽ chạy lệnh và nhập tên bảng hiện có mà không bao quanh bằng dấu ngoặc kép. Nhập schema riêng nếu cần. Kiểm tra bản xem trước trước khi sao chép hoặc tải SQL. Công cụ chạy trên thiết bị và không kết nối cơ sở dữ liệu.

Ví dụ, với SQLite và bảng `users`, đầu vào này

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

tạo ra

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Giá trị JSON ánh xạ sang SQL thế nào

Mỗi khóa cấp cao nhất khác nhau thành tên cột trong dấu ngoặc kép. Khóa thiếu và JSON `null` đều tạo SQL `NULL`, nên trường thiếu không kích hoạt giá trị mặc định của cột. Chuỗi rỗng vẫn rỗng. SQLite coi tên cột ASCII chỉ khác chữ hoa thường là giống nhau.

Số được xuất đúng như đã viết. Cơ sở dữ liệu và kiểu cột quyết định độ chính xác lưu trữ. Giữ mã định danh như `"0012"` dưới dạng chuỗi trong cột văn bản. Giá trị boolean thành `TRUE` hoặc `FALSE` trong PostgreSQL và `1` hoặc `0` trong SQLite.

Đối tượng và mảng lồng nhau được giữ cùng nhau dưới dạng văn bản JSON. Để tách thuộc tính lồng nhau thành cột, trước tiên dùng [công cụ làm phẳng JSON](../json-flattener/). Với dữ liệu bảng tính, dùng [công cụ chuyển CSV sang SQL](../csv-to-sql-insert-converter/).

Đầu ra chia thành các lô tối đa 500 hàng. Kiểm tra kiểu cột, ràng buộc và quyền trước khi chạy. Lặp lại lệnh chèn có thể tạo dữ liệu trùng hoặc vi phạm ràng buộc duy nhất.
