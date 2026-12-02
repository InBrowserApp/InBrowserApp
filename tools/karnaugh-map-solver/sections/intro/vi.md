## Lập bảng chân trị và bìa Karnaugh

Chọn hai, ba hoặc bốn biến. Trong bảng chân trị hoặc bìa Karnaugh, còn gọi là bản đồ Karnaugh, hãy chọn một ô đầu ra để chuyển lần lượt qua `0`, `1` và `X`. Thay đổi ở một bên sẽ cập nhật ngay ở bên còn lại. Các số nhỏ trên bìa là chỉ số hàng trong bảng chân trị. Ví dụ, ô `5` trên bìa bốn biến tương ứng với `A B C D = 0 1 0 1`.

Chọn **SOP** hoặc **POS** để xem biểu thức Boole tối giản. Chọn một nhóm để làm nổi bật các ô thuộc nhóm đó, rồi dùng **Sao chép biểu thức** để lấy kết quả. Nút **Xóa** đặt tất cả đầu ra trong bảng hiện tại về `0`. Công cụ giữ bảng riêng cho từng số lượng biến, vì vậy bạn có thể chuyển qua lại mà vẫn giữ các giá trị đã nhập. Dùng **Hoàn tác** để khôi phục bảng trước đó sau khi đổi giá trị, xóa bảng hoặc mở ví dụ.

## Thử gom nhóm qua hai mép của bìa

Trong ví dụ bốn biến mặc định, các ô có đầu ra `1` là `0, 2, 5, 7, 8, 10, 13, 15`. Tiêu đề hàng và cột được xếp theo thứ tự mã Gray `00, 01, 11, 10`, nên hai ô liền kề chỉ khác nhau ở một bit đầu vào. Mép trái liền kề mép phải và mép trên liền kề mép dưới.

Bốn ô ở góc đều có `B = 0` và `D = 0`, cho số hạng `B'D'`. Các ô `5, 7, 13, 15` đều có `B = 1` và `D = 1`, cho số hạng `BD`. Hai số hạng hợp thành biểu thức rút gọn `B'D' + BD`. Biểu thức này đúng khi `B` và `D` bằng nhau.

## SOP, POS và các ô không quan tâm là gì?

**Tổng các tích (SOP)** gom nhóm các ô có đầu ra `1`. Mỗi nhóm cho một tích logic (AND), rồi các tích được nối bằng phép OR. **Tích các tổng (POS)** gom nhóm các ô có đầu ra `0`. Mỗi nhóm cho một tổng logic (OR), rồi các tổng được nối bằng phép AND. Dấu nháy đơn biểu thị phép phủ định, nên `B'` là phủ định của B.

Đặt đầu ra thành `X` nếu tổ hợp đầu vào đó chấp nhận cả hai giá trị. Một nhóm có thể đưa các ô này vào nếu chúng giúp giảm số hạng hoặc số lần xuất hiện của biến. Công cụ giảm số hạng trước, rồi giảm số lần xuất hiện của biến. Nhiều biểu thức khác nhau có thể cùng đạt mức tối giản.
