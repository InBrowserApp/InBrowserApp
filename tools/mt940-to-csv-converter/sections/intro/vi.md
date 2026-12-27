## Mở sao kê MT940 trong Excel

Chọn sao kê ngân hàng SWIFT MT940 dạng văn bản thuần, thường có đuôi `.sta`, `.mt940` hoặc `.txt`. Kiểm tra bản xem trước và tải CSV. Việc chuyển đổi chạy trong trình duyệt. Dùng UTF-8 nếu có; nếu phát hiện mã hóa khác, công cụ thử Windows-1252. Đối chiếu tên và dấu với bản gốc.

Trong Excel, nhập CSV dưới dạng UTF-8 với dấu phẩy phân cách. Đặt tài khoản, ngày và tham chiếu thành **văn bản** để giữ số 0 đầu. Số tiền dùng dấu chấm thập phân. Lọc theo tài khoản và loại tiền trước khi cộng.

## Cách đọc giao dịch

Mỗi mục `:61:` tạo một dòng. Theo góc nhìn chủ tài khoản, ghi nợ `D12,50` thành **-12.50**, ghi có `C25,00` thành **25.00**. Đảo ghi nợ (`RD`) là số dương và đảo ghi có (`RC`) là số âm. Số dư đầu và cuối kỳ không được đưa vào.

- `:25:` xác định tài khoản; số dư đầu kỳ cung cấp loại tiền của sao kê.
- Ngày hiệu lực giữ định dạng **YYMMDD**, ngày ghi sổ tùy chọn giữ **MMDD**. Tệp không chỉ định thế kỷ.
- CSV giữ mã giao dịch, tham chiếu và chi tiết `:86:` nếu có. Mã riêng của ngân hàng vẫn là văn bản. Dấu nháy đơn đầu có thể bảo vệ văn bản giống công thức bảng tính.

## Hỗ trợ tệp nào?

Dùng sao kê đầy đủ có số dư đầu kỳ `:60F:` hoặc `:60M:` và số dư cuối kỳ `:62F:` hoặc `:62M:`. Giới hạn là 8 MiB và 50.000 giao dịch. Công cụ không đối chiếu số dư hoặc xử lý báo cáo trong ngày MT942. Giữ sao kê gốc để kiểm tra.

Với sao kê ISO 20022 XML, dùng [CAMT.053 sang CSV](/vi/tools/camt-to-csv-converter/). Để tạo sổ làm việc, dùng [CSV sang XLSX](/vi/tools/csv-to-xlsx-converter/).
