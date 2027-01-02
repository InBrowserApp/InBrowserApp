## Tôi đã mua bao nhiêu tiền hàng trên Amazon?

Dùng lịch sử đơn hàng bán lẻ của Amazon để xem tổng giá trị đơn hàng theo năm. Chọn một năm để so sánh các tháng có đơn hàng. Bạn có thể chuyển đổi giữa các loại tiền tệ để xem riêng từng loại. Bản tóm tắt cho biết số đơn hàng không trùng lặp và giá trị đơn lớn nhất trong khoảng thời gian đã chọn. Khi sao chép, bản tóm tắt không kèm mã đơn hàng, tên sản phẩm hay địa chỉ.

Trong mục quyền riêng tư của tài khoản Amazon, hãy yêu cầu bản sao dữ liệu và nhớ chọn cả lịch sử đơn hàng. Khi có tệp để tải xuống, hãy giải nén và chọn `Retail.OrderHistory.1.csv` hoặc `Order History.csv`. Mỗi lần chỉ mở một tệp đơn hàng bán lẻ. Trình duyệt đọc tệp ngay trên thiết bị mà không yêu cầu mật khẩu Amazon.

## Vì sao số đơn hàng có thể khác số dòng?

Một đơn hàng có thể gồm nhiều sản phẩm. Ví dụ, hai dòng có cùng `Order ID` với số tiền lần lượt là 12.50 và 7.50 USD được tính là một đơn hàng trị giá 20.00 USD. Thêm một đơn hàng trị giá 5.00 USD thì tổng giá trị hai đơn là 25.00 USD. Đơn lớn nhất có giá trị 20.00 USD.

Công cụ cộng giá trị trong cột `Total Owed` hoặc `Total Amount` của mỗi dòng một lần, không nhân với `Quantity`. Các dòng trùng lặp vẫn được cộng vào tổng nên hãy dùng tệp gốc và tránh sao chép chồng dữ liệu. Ngày đặt hàng được lấy theo ngày ghi trong `Order Date`, không quy đổi múi giờ.

## Những dòng nào được tính?

Dùng tệp UTF-8 phân tách bằng dấu phẩy với tiêu đề cột bằng tiếng Anh. Mỗi dòng cần có mã đơn hàng, ngày bắt đầu bằng `YYYY-MM-DD`, mã tiền tệ gồm ba chữ cái trong cột `Currency` và tổng tiền của dòng từ 0 trở lên. Số tiền dùng dấu chấm thập phân, có tối đa bốn chữ số sau dấu chấm và không có dấu phân cách hàng nghìn. Báo cáo đếm số dòng bị bỏ qua trên toàn bộ tệp.

Công cụ loại các dòng ghi `Canceled` hoặc `Cancelled` trong cột `Order Status` hoặc `Shipment Status`. Các trạng thái khác, kể cả đơn hàng chưa hoàn tất, vẫn được tính nếu dòng dữ liệu hợp lệ. Nếu thiếu các cột trạng thái hoặc trạng thái đã được dịch sang ngôn ngữ khác, đơn đã hủy có thể vẫn được tính. Công cụ không đối chiếu với các khoản hoàn tiền ghi riêng, tệp mua hàng kỹ thuật số hay giao dịch ngân hàng. Vì vậy, kết quả có thể khác số tiền thực tế bị trừ trên thẻ.

Xem từng dòng trong [trình chỉnh sửa CSV](../csv-editor/) hoặc nhóm theo các cột khác bằng [công cụ tạo bảng tổng hợp](../pivot-table-generator/).
