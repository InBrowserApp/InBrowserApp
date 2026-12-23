## Cách gộp tệp văn bản theo thứ tự

Chọn từ hai tệp trở lên hoặc thả cùng lúc. Thêm tệp khi cần rồi di chuyển từng tệp lên hoặc xuống. Sắp xếp theo tên đặt `part2.txt` trước `part10.txt`. Kiểm tra bản xem trước và tải một tệp UTF-8. Các tệp gốc không thay đổi.

## Nên dùng dấu phân cách nào?

- Xuống dòng: bắt đầu tệp tiếp theo trên dòng mới. Nếu văn bản trước đã kết thúc bằng ngắt dòng thì không thêm nữa. Phù hợp nhật ký hàng ngày hoặc danh sách.
- Dòng trống: để ít nhất một dòng trống giữa các phần. Dùng cho ghi chú hoặc chương Markdown.
- Không có dấu phân cách: nối trực tiếp văn bản. Ví dụ tệp chứa `sun` và `rise` thành `sunrise`.

Bật tiêu đề tên tệp để nhận biết nguồn từng phần. Ngắt dòng hiện có được giữ nguyên; ngắt dòng mới dùng LF. Khi bật tiêu đề, mỗi tiêu đề bắt đầu trên dòng riêng ngay cả khi không có dấu phân cách.

## Mã hóa văn bản và giới hạn tệp

Thêm tối đa 100 tệp tổng cộng 20 MiB. Dùng UTF-8 hoặc UTF-16 có dấu thứ tự byte (BOM). Công cụ bỏ BOM đầu mỗi tệp và ghi UTF-8 không BOM. Với mã hóa cũ, hãy dùng [công cụ chuyển mã văn bản](/vi/tools/text-encoding-converter/) trước.

Công cụ này nối văn bản thuần. Để nối bảng và chỉ giữ một tiêu đề, dùng [gộp tệp CSV](/vi/tools/merge-csv-files/). Để khôi phục các phần nhị phân được đánh số, dùng [công cụ chia và nối tệp](/vi/tools/file-splitter-joiner/).
