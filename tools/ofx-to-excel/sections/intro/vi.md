## Cách chuyển OFX hoặc QFX sang Excel

Tải sao kê OFX hoặc Quicken QFX từ ngân hàng hoặc đơn vị phát hành thẻ tín dụng rồi mở tệp tại đây. Dùng bản xem trước để kiểm tra ngày, mô tả, số tiền âm hoặc dương và loại tiền của từng giao dịch. Chọn **Tải tệp Excel** để có sổ làm việc .xlsx hỗ trợ lọc, hoặc **Tải tệp CSV** để có tệp văn bản UTF-8 dùng khi nhập vào phần mềm kế toán.

Công cụ đọc được OFX 1.x, 2.x và các tệp QFX dùng cùng định dạng sao kê. Các giao dịch ngân hàng và thẻ tín dụng đã hạch toán giữ nguyên thứ tự trong tệp nguồn. Nếu tệp có sao kê của nhiều tài khoản, hãy dùng cột tài khoản, mã ngân hàng và mã chi nhánh để phân biệt giao dịch.

## Bảng tính chứa những dữ liệu nào?

Mỗi giao dịch nằm trên một hàng. Khi có dữ liệu, tệp xuất bao gồm ngày hạch toán, mô tả, số tiền, loại tiền, tài khoản, mã ngân hàng, mã chi nhánh, loại tài khoản, loại giao dịch, ghi chú và mã giao dịch. Số tiền giữ nguyên dấu và loại tiền ban đầu. Bảng chỉ chứa các giao dịch, còn số dư trên sao kê là số dư tại một thời điểm.

Trong Excel, bạn có thể bật bộ lọc ở hàng tiêu đề, sắp xếp theo ngày và tính tổng số tiền. Khi nhập CSV vào Excel, đặt cột mã tài khoản và mã giao dịch ở dạng văn bản để giữ các số 0 ở đầu. Đối chiếu những hàng thiếu ngày hoặc số tiền với sao kê gốc trước khi đối soát.

## Xử lý sao kê ngay trong trình duyệt

Trình duyệt đọc tệp trực tiếp trên thiết bị, không tải sao kê lên mạng hay kết nối với ngân hàng. Bạn có thể dùng sao kê mẫu để xem trước định dạng đầu ra. Để chuyển theo chiều ngược lại, hãy mở công cụ chuyển CSV sang OFX hoặc Excel sang OFX.
