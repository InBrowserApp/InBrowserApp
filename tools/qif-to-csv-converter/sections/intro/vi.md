## Cách mở tệp QIF trong Excel

Chọn tệp Quicken Interchange Format hoặc thử ví dụ. Kiểm tra ngày, đối tượng giao dịch và số tiền, rồi tải CSV xuống. Việc chuyển đổi diễn ra trong trình duyệt và không cần đăng nhập ngân hàng.

Trong Excel, nhập tệp bằng **Dữ liệu → Từ văn bản/CSV**. Chọn UTF-8 và dấu phân cách là dấu phẩy. Nếu thứ tự ngày không rõ, hãy nhập ngày dưới dạng văn bản. Ví dụ, `03/04/2025` có thể là ngày 4 tháng 3 hoặc ngày 3 tháng 4. Với số tiền, hãy dùng dấu thập phân và dấu phân cách hàng nghìn của tài khoản nguồn. Bảng tính có thể thay đổi các giá trị này nếu bạn mở trực tiếp CSV.

## Giao dịch chia khoản được xử lý thế nào?

Một bản ghi QIF kết thúc bằng `^`. Dòng D chứa ngày, P chứa đối tượng giao dịch và T chứa tổng số tiền. Với một giao dịch **−45.00** được chia thành thực phẩm −30.00 và đồ gia dụng −15.00, CSV có một hàng với −45.00 trong cột số tiền. Ô chi tiết chia khoản giữ các dòng danh mục, ghi chú và số tiền cùng nhau. Khi cộng cột số tiền, giao dịch chỉ được tính một lần.

## Tài khoản được hỗ trợ và giới hạn

Dùng tệp xuất từ tài khoản ngân hàng, tiền mặt, thẻ tín dụng, tài sản hoặc nợ. Công cụ đọc tên tài khoản nếu có và bỏ qua các danh sách như danh mục. Hãy xuất riêng giao dịch đầu tư. Đây là bảng giao dịch, không phải bản sao lưu mọi thiết lập Quicken. Hãy giữ tệp gốc.

Tệp tối đa 8 MiB và 50.000 giao dịch. UTF-8 được hỗ trợ có hoặc không có dấu thứ tự byte (BOM); UTF-16 cần có BOM. Nếu giải mã UTF-8 thất bại, hãy kiểm tra kỹ bản xem trước Windows-1252. Văn bản giống công thức bảng tính có thể được thêm dấu nháy đơn ở đầu. Với định dạng sao kê khác, dùng [chuyển OFX hoặc QFX sang Excel](../ofx-to-excel/). Để điều chỉnh cột trước khi nhập, mở CSV trong [trình chỉnh sửa CSV](../csv-editor/).
