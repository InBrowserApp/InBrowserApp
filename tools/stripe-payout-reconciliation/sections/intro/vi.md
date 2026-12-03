## Đối chiếu khoản chi trả Stripe với tiền vào tài khoản ngân hàng

Trong Stripe, mở **Payout reconciliation** và tải CSV **Itemized** cho các khoản chi trả tự động. Bao gồm mã và ngày chi trả, mã giao dịch số dư, loại giao dịch báo cáo, tiền tệ, số tiền gộp, phí và số tiền ròng. Nếu có, hãy chọn thêm mã tham chiếu khoản chi trả hoặc mã truy vết. Xuất sao kê của tài khoản nhận tiền cho khoảng ngày bao gồm các khoản chi trả đó.

Mở cả hai tệp CSV, rồi chọn cột ngày, số tiền và tiền tệ trong sao kê nếu cần. Nếu tệp không có cột tiền tệ, hãy chọn tiền tệ của tài khoản ngân hàng. Nhập số tiền theo đơn vị tiền tệ chính, ví dụ `1234.56` USD. Số tiền nhận vào tài khoản phải là số dương. Có thể chọn thêm cột tham chiếu hoặc nội dung giao dịch để hỗ trợ đối chiếu. Cả hai tệp đều được xử lý trong trình duyệt.

Thêm tên cột vào hàng đầu tiên của tệp CSV ngân hàng. Dùng dấu chấm làm dấu phân cách thập phân cho số tiền khi xuất từ Stripe.

## Kiểm tra khoản khớp, phí và tiền hoàn theo từng đợt chi trả

Công cụ nhóm các dòng của Stripe theo mã khoản chi trả, cộng số tiền ròng và hiển thị phí cùng tiền hoàn theo loại tiền tệ của từng đợt. Công cụ ưu tiên ghép theo mã khoản chi trả, mã tham chiếu hoặc mã truy vết duy nhất. Mục khớp tham chiếu nhưng lệch số tiền hoặc tiền tệ sẽ được giữ lại để rà soát. Khi không có tham chiếu, công cụ đề xuất khoản ghi có duy nhất có cùng số tiền và tiền tệ trong khoảng ba ngày so với ngày chi trả Stripe.

Nếu có nhiều khoản ghi có hoặc nhiều đợt chi trả có thể ghép với nhau, hãy kiểm tra sao kê trước khi xác nhận. Ngày chi trả Stripe là ngày dùng cho báo cáo, nên ngân hàng có thể ghi có vào một ngày khác. Nếu sao kê có cả tiền gửi từ nguồn khác, các khoản đó có thể xuất hiện trong danh sách chưa khớp.

## Xuất chênh lệch để rà soát

Chọn **Xuất chênh lệch** để lưu các mục được đề xuất ghép, các chênh lệch về số tiền hoặc tiền tệ và các dòng chưa khớp vào CSV. Dùng mã khoản chi trả và số dòng trong sao kê để tìm từng mục trong tệp gốc. Xem [báo cáo đối soát khoản chi trả của Stripe](https://docs.stripe.com/reports/payout-reconciliation) để biết các trường xuất và thời điểm ghi nhận khoản chi trả tự động.

Chênh lệch bằng số tiền ngân hàng ghi có trừ số tiền ròng từ Stripe và chỉ được tính khi hai khoản cùng loại tiền tệ.
