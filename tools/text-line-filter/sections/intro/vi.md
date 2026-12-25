## Cách giữ hoặc loại bỏ dòng chứa văn bản

Dán nhật ký, cột mã đơn hàng hoặc danh sách đường dẫn. Nhập văn bản cần tìm và chọn **Giữ** để trích xuất dòng khớp hoặc **Loại bỏ** để loại chúng. Văn bản gốc được giữ nguyên. Sao chép kết quả hoặc lưu thành tệp văn bản UTF-8.

Ví dụ, tìm `error` trong ba dòng sau.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Tìm kiếm mặc định giữ hai dòng cuối vì `errors` cũng chứa `error`. Bật **Phân biệt chữ hoa chữ thường** và tìm `ERROR` để chỉ giữ dòng timeout.

## Khớp đầu hoặc cuối dòng

Chọn **Loại bỏ** và **Bắt đầu bằng**, rồi nhập `#` để loại bỏ dòng chú thích. Khoảng trắng trước `#` sẽ khiến dòng không khớp. Chọn **Giữ** và **Kết thúc bằng**, rồi nhập `.pdf` để giữ đường dẫn PDF. Dấu chấm được hiểu theo nghĩa đen và khoảng trắng sau phần mở rộng cũng ảnh hưởng đến kết quả.

Bộ lọc giữ nguyên thứ tự, khoảng trắng và các dòng trùng của những dòng được chọn. Dòng trống được tính, nhưng ký tự xuống dòng cuối cùng không tạo thêm dòng. Để xóa dòng trùng hoặc sắp xếp, dùng [Trình sắp xếp dòng văn bản](/vi/tools/text-line-sorter/).
