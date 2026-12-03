## So sánh hoạt động mạng trước và sau khi phát hành

So sánh hai tệp HTTP Archive (HAR) để xem điều gì thay đổi khi tải cùng một trang hoặc thực hiện cùng một thao tác. Tìm các yêu cầu phát sinh sau khi triển khai, xác định lời gọi API chậm hơn hoặc kiểm tra xem tài nguyên mới có làm tăng số byte truyền qua mạng hay không. Cả hai bản ghi đều được đọc trong trình duyệt của bạn.

## Ghi lại hai tệp HAR

1. Mở công cụ dành cho nhà phát triển của trình duyệt rồi chuyển đến bảng **Network**. Xóa danh sách yêu cầu, sau đó tải lại trang hoặc lặp lại thao tác cần đo.
2. Xuất nhật ký mạng dưới dạng tệp HAR. Trong Chrome, chọn **Export HAR (sanitized)**.
3. Sau khi thay đổi, ghi lại lần nữa với cùng thiết lập bộ nhớ đệm và giới hạn tốc độ mạng. Tải bản ghi ban đầu vào mục **Trước** và bản ghi thứ hai vào mục **Sau**.

## Đọc kết quả so sánh

Công cụ ghép các yêu cầu theo phương thức HTTP và URL đầy đủ, bao gồm cả chuỗi truy vấn. Nếu cùng một yêu cầu xuất hiện nhiều lần, lần xuất hiện đầu tiên trong bản ghi này sẽ được ghép với lần đầu tiên trong bản ghi kia, lần thứ hai sẽ được ghép với lần thứ hai và cứ thế tiếp tục. Nếu tên tệp tài nguyên hoặc chuỗi truy vấn thay đổi, yêu cầu mang URL mới sẽ được đánh dấu là mới, còn yêu cầu mang URL cũ được đánh dấu là đã biến mất.

Mỗi hàng hiển thị thời lượng, dung lượng truyền của phản hồi và trạng thái HTTP trước và sau khi thay đổi. Nếu thời lượng tăng từ 120 ms lên 340 ms, kết quả sẽ hiển thị +220 ms. Chọn **Thời lượng tăng nhiều nhất** để ưu tiên các yêu cầu chậm đi, hoặc chọn **Dung lượng truyền tăng nhiều nhất** để tìm phản hồi có kích thước tăng lên. Nếu bản ghi có giá trị dung lượng truyền, công cụ sẽ dùng giá trị đó. Nếu thiếu, công cụ cộng kích thước phần đầu và phần thân phản hồi đã ghi nhận. Dấu gạch ngang cho biết không có số liệu hoặc yêu cầu không xuất hiện trong bản ghi tương ứng.

Các yêu cầu có thể chạy đồng thời. Hãy so sánh các bản ghi của cùng một quy trình và ghi lại lần nữa nếu bộ nhớ đệm, điều kiện mạng hoặc lưu lượng nền có thể giải thích sự khác biệt.
