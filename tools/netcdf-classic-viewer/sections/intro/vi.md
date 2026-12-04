## Mở tệp NetCDF Classic

Chọn **Mở tệp NetCDF** hoặc thả tệp `.nc` vào trình xem. CDF-1 và CDF-2 là các định dạng phổ biến cho dữ liệu khoa học dạng lưới về thời tiết, đại dương và các lĩnh vực khác. Chọn **Dùng thử ví dụ** để khám phá một tập nhỏ các quan sát đại dương. Trình xem đọc phần đầu tệp và xem trước một số giá trị ngay trên trình duyệt của bạn.

## Kiểm tra biến, chiều và thuộc tính

Trong **Biến**, chọn một biến để xem kiểu dữ liệu, thứ tự chiều, kích thước theo chiều và các thuộc tính của biến. Đơn vị và mô tả thường được lưu dưới dạng thuộc tính. Trong **Chiều**, xem độ dài của từng chiều và xác định chiều không giới hạn, chẳng hạn trục thời gian có thể mở rộng khi có thêm quan sát. Mở **Thuộc tính toàn cục** để xem thông tin về toàn bộ tệp, chẳng hạn tiêu đề, nguồn và các quy ước.

## Diễn giải các giá trị được lưu

**Giá trị được lưu** hiển thị mẫu từ đầu một biến theo thứ tự trong tệp. Các giá trị được hiển thị đúng như khi lưu. Với biến được đóng gói, các thuộc tính của biến có thể mô tả cách diễn giải các số được lưu bằng `scale_factor`, `add_offset` và `_FillValue`. Trình xem này đọc các cách mã hóa CDF-1 và CDF-2 của NetCDF Classic. NetCDF-4 và CDF-5 sử dụng các cách mã hóa khác.
