## Cách ghép hai tệp CSV theo cột

Mở cả hai tệp CSV rồi chọn cột dùng để ghép trong mỗi tệp. Tiêu đề cột có thể khác nhau. Ví dụ, bảng giá dùng `SKU` còn bảng tồn kho dùng `Product code`. Đặt tiêu đề cột ở hàng có dữ liệu đầu tiên của cả hai tệp, rồi chọn **Ghép tệp** để kết hợp dữ liệu.

Công cụ ghép theo đúng giá trị trong các cột đã chọn. Ví dụ, `0012` và `12` là hai khóa khác nhau. Hàng có khóa trống sẽ không được ghép. Thử với bảng giá và tồn kho mẫu để xem một sản phẩm có bản ghi tồn kho tương ứng, một sản phẩm không có bản ghi tồn kho và lượng tồn của một sản phẩm chưa có trong bảng giá.

## Xem các hàng ghép được và tìm hàng thiếu

Chế độ **Đã khớp** hiển thị các hàng đã ghép thành công. **Chỉ có trong tệp thứ nhất** và **Chỉ có trong tệp thứ hai** hiển thị những hàng không có giá trị khớp ở tệp kia. **Tất cả hàng** gồm cả hai nhóm. Tệp tải xuống chứa mọi hàng của chế độ xem hiện tại, kể cả khi bản xem trước chỉ hiển thị vài hàng đầu tiên.

Báo cáo gộp hai cột dùng để ghép thành một cột khóa và thêm cột trạng thái ghép. Các cột khác ở cả hai tệp vẫn được giữ lại, với tên riêng cho những tiêu đề trùng nhau. Nếu một khóa xuất hiện nhiều lần, mỗi cặp hàng khớp tạo thành một hàng mới. Ví dụ, một hàng giá và hai hàng tồn kho cùng SKU sẽ tạo ra hai hàng đã ghép.

## Mở tệp CSV trong ứng dụng bảng tính

Tệp tải xuống là CSV mã hóa UTF-8. Bạn có thể nhập tệp vào Excel, Google Sheets hoặc LibreOffice. Hãy nhập các cột mã định danh ở dạng văn bản để giữ số 0 ở đầu. Hai tệp nguồn đều được xử lý trong trình duyệt.
