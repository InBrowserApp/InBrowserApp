## Mở tệp Arrow hoặc Feather

Chọn **Mở tệp dữ liệu** hoặc thả tệp `.arrow` hay `.feather` vào trình xem. Các tệp và luồng Apache Arrow IPC đều được hỗ trợ. Feather v2 sử dụng cùng định dạng tệp Arrow IPC. Trình xem đọc dữ liệu không nén cũng như dữ liệu nén bằng LZ4 và Zstandard. Nếu có tệp Feather v1, hãy lưu tệp dưới dạng Feather v2 trong chương trình đã tạo tệp đó.

## Duyệt các hàng và đọc lược đồ

Trong **Dữ liệu**, dùng các nút chuyển trang để duyệt các bản ghi. Chọn một ô để xem đầy đủ giá trị, bao gồm văn bản dài, danh sách và bản ghi lồng nhau. Bảng hiển thị giá trị thiếu dưới dạng `null`. Trong **Lược đồ**, kiểm tra kiểu dữ liệu của từng cột, theo dõi các trường thụt lề trong kiểu lồng nhau và xem trường đó có thể chứa giá trị null hay không.

## Kiểm tra số và dấu thời gian trên thiết bị

Trình xem giữ nguyên các chữ số của số nguyên 64 bit và số thập phân. Dấu thời gian có múi giờ được hiển thị theo UTC, còn múi giờ gốc và độ chính xác được ghi trong lược đồ. Tệp được giải mã bằng worker của trình duyệt trên thiết bị của bạn. Kích thước tệp có thể mở tùy thuộc vào bộ nhớ mà trình duyệt có thể sử dụng.
