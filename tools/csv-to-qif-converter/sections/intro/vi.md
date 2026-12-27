## Chuyển sao kê ngân hàng sang QIF

Mở tệp CSV hoặc TSV xuất cho một tài khoản và một loại tiền. Nếu ngân hàng đặt tiêu đề phía trên bảng, chọn hàng chứa tên cột. Ghép ngày, người nhận và số tiền. Nếu cột ghi nợ và ghi có riêng biệt, ghép tiền rút với tiền ra và tiền gửi với tiền vào.

Đối chiếu tổng với sao kê. Khoản mua phải âm và tiền gửi phải dương. Nếu ngân hàng ghi khoản mua bằng thẻ là số dương, hãy đảo dấu của cột số tiền duy nhất. Với `1,234`, hãy chọn rõ dấu phân cách thập phân và kiểm tra bản xem trước là số nguyên 1234 hay số thập phân 1.234.

## Chọn riêng ngày đầu vào và đầu ra

Trong CSV có ngày trước tháng, `03/04/2026` là ngày 3 tháng 4. Chọn QIF xuất tháng trước ngày thì ngày trở thành `D04/03/2026`. Chọn cùng thứ tự ngày trong ứng dụng nhận và kiểm tra bản ghi đầu tiên trước khi nhập toàn bộ tệp.

Với khoản thanh toán 48.25, `T-48.25` là số tiền có dấu. Các dòng `P`, `M` và `L` lần lượt chứa người nhận, ghi nhớ và danh mục. Mỗi giao dịch kết thúc bằng `^`; dấu xuống dòng trong trường được đổi thành khoảng trắng. Dấu hai chấm có thể phân tách danh mục và danh mục con, ví dụ `Food:Groceries`.

## Tôi có thể nhập gì?

Tệp tải xuống là Quicken Interchange Format mã hóa UTF-8 cho tài khoản ngân hàng, thẻ tín dụng hoặc tiền mặt. Chọn tài khoản đích và loại tiền tương ứng trong phần mềm. Khả năng hỗ trợ tùy ứng dụng và phiên bản. Kiểm tra trùng lặp trước khi nhập lại cùng khoảng ngày.

Tối đa 50.000 dòng dữ liệu và 8 MiB; mỗi dòng là một giao dịch. Giao dịch đầu tư, chuyển tiền giữa các tài khoản và danh mục chia nhỏ không thuộc phạm vi chuyển đổi. Sửa dòng bằng [trình sửa CSV](/vi/tools/csv-editor/); thử [CSV sang OFX](/vi/tools/csv-to-ofx-converter/) nếu ứng dụng cần thông tin tài khoản và mã tiền tệ; dùng [QIF sang CSV](/vi/tools/qif-to-csv-converter/) để xem QIF có sẵn.
