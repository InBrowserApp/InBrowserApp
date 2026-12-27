## Đổi cột bảng tính thành bộ lọc SQL

Sao chép cột không có tiêu đề và dán mỗi giá trị một dòng. Chọn **IN** để khớp hoặc **NOT IN** để loại trừ. Dán đoạn sau tên cột trong truy vấn. Công cụ chạy cục bộ và không kết nối cơ sở dữ liệu.

Ví dụ dán ba mã sản phẩm sau để tạo truy vấn ở chế độ văn bản.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Dấu nháy đơn được nhân đôi trong chuỗi SQL và dấu phẩy vẫn thuộc mã cuối. Nếu các giá trị nằm trên một dòng phân cách bằng dấu phẩy, dùng [công cụ chuyển đổi danh sách](/vi/tools/comma-separated-list-converter/) để đưa mỗi mục lên một dòng.

## Khi nào dùng số nguyên?

Dùng **Văn bản** cho mã bưu chính, số tài khoản có số 0 đầu và tên. Nhập giá trị thô không có dấu nháy SQL. Chế độ số nguyên nhận dấu tùy chọn và bỏ số 0 đầu. Mọi chữ số của ID lớn được giữ lại nhưng cột cơ sở dữ liệu phải hỗ trợ phạm vi đó.

Dòng trống bị bỏ qua. Tắt cắt khoảng trắng nếu khoảng trắng hai đầu quan trọng. Xóa trùng giữ lần xuất hiện đầu tiên sau định dạng. Với danh sách dài, đặt mỗi giá trị SQL trên một dòng và dùng [công cụ định dạng SQL](/vi/tools/sql-formatter-and-linter/) cho phần truy vấn còn lại.

## NULL và dấu gạch chéo ngược được xử lý thế nào?

Trong chế độ văn bản, NULL thành chuỗi `'NULL'`. Giá trị null của cơ sở dữ liệu cần `IS NULL`. Để gồm hàng thiếu mã nhưng loại một số giá trị, dùng `code NOT IN ('A', 'B') OR code IS NULL`.

Dùng SQLite hoặc PostgreSQL với `standard_conforming_strings` được bật. Dấu gạch chéo ngược giữ nguyên và có thể được hiểu khác với cài đặt khác. Trong mã ứng dụng, liên kết giá trị dưới dạng tham số truy vấn. Với dữ liệu lớn, cân nhắc bảng trung gian và phép join.
