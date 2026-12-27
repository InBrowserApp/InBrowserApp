## Kiểm tra CSV trước khi nhập

Dán các ô từ bảng tính hoặc mở tệp CSV hay TSV mã hóa UTF-8. Xác nhận dấu phân cách và tắt tùy chọn tiêu đề nếu hàng đầu là dữ liệu. Phân tích bao gồm mọi hàng dữ liệu được chấp nhận, tối đa 256 KiB, 100 cột và 50.000 ô kể cả tiêu đề. Dòng trống được bỏ qua; hàng có dấu phân cách nhưng không có giá trị vẫn được tính.

## Giá trị khác nhau và giá trị chỉ xuất hiện một lần

Giả sử một cột chứa `A7`, `B8`, `A7` và một ô trống. Số ô trống là **1 trên 4 (25%)**. Có **2 giá trị khác nhau** vì A7 chỉ được tính một lần trong tổng này. Chỉ có **1 giá trị xuất hiện một lần**, là B8. Mở rộng cột để xem năm giá trị không trống phổ biến nhất; nếu cùng số lần, chúng được xếp theo thứ tự xuất hiện đầu tiên.

Giá trị được so sánh theo văn bản chính xác. `01` khác `1`, chữ hoa và chữ thường cũng khác nhau. Khoảng trắng được giữ nguyên nên ô chỉ chứa khoảng trắng không phải ô trống. Chuỗi `NULL` và `N/A` cũng được tính là văn bản.

## Cột này có thể làm khóa không?

Trước khi [nối các tệp CSV](/vi/tools/join-csv-files/), hãy kiểm tra số giá trị khác nhau có bằng số hàng dữ liệu không. Nếu bằng nhau, mỗi hàng có một giá trị không trống khác nhau trong cột đó. ID lặp lại có thể hợp lệ trong lịch sử đơn hàng. Kiểm tra chúng trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/) trước khi [xóa bản trùng](/vi/tools/csv-duplicate-remover/).

Sao chép hoặc tải bản tóm tắt để chia sẻ số đếm mà không kèm giá trị mẫu. Báo cáo có tên cột, vì vậy hãy kiểm tra thông tin nhạy cảm trước khi chia sẻ.
