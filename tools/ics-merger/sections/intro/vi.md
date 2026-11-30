## Gộp các tệp lịch ICS

Thêm một hoặc nhiều tệp `.ics` từ Lịch Google, Lịch Apple, Outlook hoặc ứng dụng lịch khác. Kiểm tra số mục trong từng tệp, rồi tải xuống tệp ICS đã gộp. Nếu ứng dụng xuất tệp ZIP, hãy giải nén trước khi chọn các tệp lịch bên trong. Thử tệp mẫu để xem phiên bản mới hơn của một sự kiện thay thế bản sao trong lần xuất trước.

## Cách xử lý sự kiện trùng lặp và bản cập nhật

Công cụ đối chiếu sự kiện dựa trên mã định danh (UID) trong lịch. Với sự kiện lặp lại, công cụ còn xét mã định danh của lần diễn ra đã chỉnh sửa. Công cụ giữ bản có số phiên bản cao nhất. Khi số phiên bản bằng nhau, bản có thời điểm chỉnh sửa hoặc dấu thời gian mới hơn được ưu tiên. Nếu các tiêu chí đều bằng nhau, bản xuất hiện trước theo thứ tự tệp được giữ lại. Các sự kiện cùng tiêu đề có thể vẫn là các mục riêng. Lần diễn ra đã chỉnh sửa được lưu thành mục riêng bên cạnh chuỗi sự kiện lặp lại.

## Giữ nguyên ngày và giờ trên lịch

Lịch mới giữ nguyên ngày của sự kiện cả ngày, quy tắc lặp lại, các lần diễn ra đã chỉnh sửa và lời nhắc. Tệp cũng giữ các định nghĩa múi giờ được nhúng mà các mục đã lưu sử dụng. Nếu hai mục được giữ lại dùng các định nghĩa xung đột cho cùng một múi giờ, hãy bỏ một tệp gây xung đột trước khi tải xuống. Nhờ vậy, sự kiện giữ nguyên giờ địa phương ban đầu.

## Nhập lịch đã gộp

Trong Lịch Google, chọn **Cài đặt → Nhập và xuất**. Trong Lịch Apple, chọn **Tệp → Nhập**. Để kiểm tra lịch đã gộp trước, hãy mở tệp bằng [Trình xem tệp lịch ICS](../ics-calendar-viewer/). Công cụ đọc các lịch nguồn và lưu kết quả vào tệp mới trên thiết bị của bạn.
