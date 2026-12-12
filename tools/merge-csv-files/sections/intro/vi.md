## Cách gộp các tệp CSV với một hàng tiêu đề

Chọn ít nhất hai tệp CSV hoặc TSV, hoặc thả chúng cùng lúc. Hàng đầu tiên của mỗi tệp cung cấp tên cột. Bản xem trước cho thấy dữ liệu được căn theo cột như thế nào. Dùng các mũi tên để thay đổi thứ tự tệp, rồi chọn **Tải CSV đã gộp**. Các hàng trong mỗi tệp giữ nguyên thứ tự ban đầu, kể cả hàng trùng lặp.

## Nếu thứ tự cột khác nhau thì sao?

Hãy thử các báo cáo hàng tháng. Tháng Một có `Order ID,Item,Units`. Tháng Hai có `Item,Order ID,Region`. Tệp đã gộp có bốn cột theo thứ tự `Order ID,Item,Units,Region`. Mã đơn hàng tháng Hai nằm dưới `Order ID` dù cột đó đã đổi vị trí. Vùng của tháng Một và số lượng của tháng Hai để trống.

Các cột xuất hiện theo thứ tự được gặp lần đầu. Khoảng trắng quanh tiêu đề được bỏ qua, nhưng `SKU` và `sku` là hai cột riêng. Đổi tên tiêu đề trống hoặc trùng lặp trong [Trình chỉnh sửa CSV](../csv-editor/) trước khi gộp. Để xác định báo cáo nguồn của một hàng, chọn **Thêm tên tệp nguồn vào mỗi hàng**. Một cột mới tên `source_file` sẽ được thêm, kèm hậu tố số nếu tên đó đã được dùng.

## Nối hàng hay khớp bản ghi theo ID?

Nối hàng khi mỗi tệp chứa một nhóm bản ghi khác cùng loại, chẳng hạn đơn hàng của các tháng khác nhau. Nếu đơn hàng ở một tệp và thông tin khách hàng ở tệp khác, hãy dùng [Ghép tệp CSV theo cột](../join-csv-files/) để khớp theo ID khách hàng. Để chia tệp đã gộp thành các tệp nhỏ hơn để nhập, hãy dùng [Công cụ chia CSV](../csv-splitter/).

## Những định dạng CSV nào được hỗ trợ?

Dùng UTF-8 hoặc UTF-16 có dấu thứ tự byte. Công cụ nhận diện các dấu phân cách phổ biến gồm dấu phẩy, dấu chấm phẩy, tab và dấu gạch đứng. Nếu dấu phẩy thập phân làm việc nhận diện bị nhầm, hãy đặt `sep=;` trên một dòng riêng phía trên hàng tiêu đề để dùng dấu chấm phẩy làm dấu phân cách. Công cụ giữ ngắt dòng trong dấu ngoặc kép bên trong một ô và bỏ qua dòng trống. Tệp tải xuống dùng UTF-8, phân cách bằng dấu phẩy và có dấu thứ tự byte. Các giá trị như `00123` giữ nguyên số 0 trong CSV. Hãy nhập cột đó dưới dạng văn bản để các số 0 vẫn hiển thị trong bảng tính.

Việc gộp diễn ra trong trình duyệt. Giá trị ô được giữ nguyên, kể cả văn bản mà bảng tính có thể chạy như công thức. Hãy kiểm tra các tệp từ nguồn lạ trước khi mở kết quả trong bảng tính.
