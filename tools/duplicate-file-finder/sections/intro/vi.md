## Cách tìm tệp trùng lặp trong thư mục

Chọn **Chọn thư mục** để quét một thư mục và các thư mục con. Hãy thử với thư mục tải xuống, ảnh đã xuất hoặc bản sao lưu cũ. Báo cáo nhóm các tệp có nội dung giống hệt nhau và hiển thị đường dẫn đến từng bản sao. Dùng **Sao chép đường dẫn** để lưu danh sách của từng nhóm khi xem xét tệp trong trình quản lý tệp. Quá trình quét chạy trong trình duyệt và các tệp vẫn nằm trên thiết bị của bạn.

## Tệp trùng lặp được phát hiện như thế nào?

Các tệp cùng kích thước là đối tượng cần so sánh. Công cụ đọc từng tệp theo từng phần và so sánh mã kiểm tra SHA-256 với các tệp khác cùng kích thước. Ví dụ, `Downloads/photos/beach.jpg` và `Downloads/backup/beach-copy.jpg` xuất hiện trong cùng nhóm nếu có cùng các byte. Ảnh đã đổi kích thước, tài liệu đã chỉnh sửa hoặc tệp chỉ có cùng tên có thể có nội dung khác nhau.

## Dung lượng bản sao thừa có nghĩa là gì?

Công cụ tính các tệp có thể xóa nếu giữ lại một bản sao trong mỗi nhóm. Nhóm có ba bản sao của một tệp 4 MiB có hai bản sao thừa với tổng dung lượng 8 MiB. Các nhóm có dung lượng bản sao thừa lớn nhất được đưa lên đầu. Hãy chọn đường dẫn cần giữ dựa trên nơi bạn sử dụng tệp. Việc di chuyển hoặc xóa được thực hiện trong trình quản lý tệp.
