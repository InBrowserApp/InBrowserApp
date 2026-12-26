## Cách mở sao kê CAMT.053 trong Excel

Chọn sao kê **CAMT.053 XML** của ngân hàng hoặc thử mẫu. Kiểm tra tài khoản, ngày và số tiền trong bản xem trước, rồi tải CSV xuống. Trong Excel, nhập tệp với mã hóa UTF-8 và dấu phân cách là dấu phẩy. Đặt cột tài khoản và mã tham chiếu thành **Văn bản** để giữ các số 0 ở đầu. Nếu bảng tính dùng dấu phẩy thập phân, hãy chọn thiết lập vùng đọc dấu chấm thập phân khi nhập số tiền.

## Những giao dịch nào xuất hiện trong CSV?

Mỗi mục ngân hàng (`Ntry`) trở thành một hàng. Khoản ghi có EUR 1250.00 hiển thị là **1250.00**, còn khoản ghi nợ EUR 48.75 hiển thị là **-48.75**. Loại tiền nằm ở cột riêng. Lọc theo tài khoản, loại tiền và trạng thái mục trước khi cộng số tiền. Số dư đầu kỳ và cuối kỳ không được đưa vào.

Một khoản thanh toán theo lô có thể chứa nhiều chi tiết giao dịch trong một mục. Công cụ chỉ giữ tổng số tiền của ngân hàng một lần và gộp tên cùng chi tiết thanh toán có sẵn vào cùng hàng. Ngày ghi sổ là ngày ngân hàng ghi nhận mục đó. Ngày giá trị được dùng để tính lãi.

## Có thể dùng tệp nào?

Dùng sao kê ngân hàng ISO 20022 UTF-8 không nén có thông điệp `BkToCstmrStmt`. Báo cáo CAMT.052, thông báo CAMT.054 và chỉ thị thanh toán là các thông điệp khác. CSV chỉ là bản tóm tắt; hãy giữ XML để đối soát và xem chi tiết riêng của ngân hàng.

Với tệp xuất khác của ngân hàng, thử [chuyển OFX sang Excel](../ofx-to-excel/) hoặc [chuyển QIF sang CSV](../qif-to-csv-converter/).
