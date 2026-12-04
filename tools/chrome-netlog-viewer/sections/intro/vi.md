## Xuất NetLog từ Chrome

Mở `chrome://net-export` trong Chrome, chọn **Start Logging to Disk**, rồi tái hiện sự cố mạng. Dừng ghi nhật ký để hoàn tất tệp JSON. Mở tệp đó tại đây hoặc dùng thử ví dụ để xem lỗi DNS, kết nối bị từ chối và lỗi HTTP. Trình xem đọc tệp xuất ngay trong trình duyệt của bạn.

## Tìm lỗi DNS, kết nối và yêu cầu

Chrome gán các sự kiện liên quan vào cùng một nguồn. Lọc **Nguồn** theo **Yêu cầu**, **DNS** hoặc **Kết nối**, rồi tìm URL, máy chủ hoặc tên lỗi. Bật **Chỉ các lỗi** để tìm nguồn có lỗi mạng Chrome hoặc phản hồi HTTP với mã trạng thái 4xx hay 5xx. Tên lỗi Chrome được lấy từ tệp xuất khi có sẵn.

## Theo dõi các sự kiện của một nguồn

Mở một nguồn để đọc các sự kiện theo thứ tự ghi lại. Thời gian được tính bằng mili giây từ đầu nhật ký. Mở rộng **Tham số** để kiểm tra các trường đã ghi, hoặc theo nguồn liên quan khi Chrome ghi lại liên kết. Trình xem chấp nhận tệp JSON NetLog xuất đầy đủ có dung lượng tối đa 100 MiB. Chế độ ghi nhật ký mặc định của Chrome đủ cho hầu hết các bước kiểm tra DNS và kết nối.
