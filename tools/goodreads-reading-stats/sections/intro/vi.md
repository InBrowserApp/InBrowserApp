## Xem một năm đọc sách

Trên [trang xuất của Goodreads](https://www.goodreads.com/review/import), chọn **Export Library**. Khi tệp sẵn sàng, lưu `goodreads_library_export.csv` và mở tại đây. Dùng tệp gốc để ứng dụng bảng tính không thay đổi ngày tháng. Bài đánh giá và ghi chú riêng tư vẫn ở trong trình duyệt.

So sánh số sách giữa các năm, rồi chọn một năm để xem cả mười hai tháng, kể cả tháng không đọc xong cuốn nào. Sao chép bản tóm tắt vào nhật ký đọc sách hoặc dùng [công cụ tính kế hoạch đọc sách](/vi/tools/reading-plan-calculator/) để lên lịch cho cuốn tiếp theo.

## Những sách nào được tính?

Mỗi hàng có `read` trong `Exclusive Shelf` được tính một lần, ngay cả khi `Read Count` cao hơn. Tệp xuất không có ngày riêng cho từng lần đọc lại. Sách thiếu `Date Read` hoặc có ngày không hợp lệ vẫn được tính vào tổng và hiện dưới **Không có ngày đọc xong**. Ngày thêm sách vào thư viện có thể sớm hơn nhiều năm và không được dùng thay thế.

Ví dụ, nếu bạn đọc xong hai cuốn trong tháng Một và cuốn thứ ba không có ngày, tổng là ba cuốn; tháng Một hiển thị hai cuốn. Nếu một năm có vẻ thiếu dữ liệu, hãy kiểm tra ngày trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/).

## Cách tính số trang, điểm đánh giá và tác giả

Tổng số trang cộng các số nguyên dương trong `Number of Pages`. Nếu ba cuốn lần lượt có 240 trang, 310 trang và không rõ số trang, tổng là **550 trang từ hai cuốn**. Điểm trung bình dùng `My Rating` từ 1 đến 5. Các điểm 5, 4 và 0 cho kết quả **4,5 trên 5** vì 0 nghĩa là chưa đánh giá.

Danh sách hiển thị tối đa năm tên trong `Author`, xếp theo số sách đã đọc. Các cách viết khác nhau được tính riêng. Đồng tác giả chỉ có trong `Additional Authors` không được tính.
