## Mở tệp RIS trong Excel như thế nào?

Xuất tài liệu tham khảo từ cơ sở dữ liệu nghiên cứu hoặc trình quản lý như Zotero hay EndNote. Chọn RIS và kèm tóm tắt, từ khóa nếu cần để sàng lọc. Thả tệp UTF-8 vào đây, kiểm tra bản xem trước rồi tải CSV. Trong Excel hoặc Google Sheets, nhập dưới dạng tệp phân tách bằng dấu phẩy. Đặt cột mã định danh và ngày thành văn bản để giữ số 0 đầu và ngày gốc.

Mỗi tài liệu tạo một dòng, kể cả bản trùng. Công cụ chạy cục bộ và không tra cứu siêu dữ liệu còn thiếu. Giới hạn tệp là 10 MiB và bảng là một triệu ô.

## Tiêu đề cột có nghĩa gì?

CSV giữ thẻ RIS hai ký tự gốc làm tiêu đề. Bản ghi bắt đầu bằng `TY` (loại) và kết thúc bằng `ER`; `ER` đánh dấu ranh giới và không tạo cột. Các trường thường gặp gồm `TI` cho tiêu đề, `AU` tác giả, `PY` ngày xuất bản, `DO` DOI, `AB` tóm tắt và `KW` từ khóa.

Ví dụ, hai dòng `AU` chứa **Lee, Kim** và **Costa, Ana** thành **Lee, Kim | Costa, Ana** trong một ô. Dòng tiếp nối được nối bằng dấu cách; trường thiếu để trống. Các thẻ khác nhau như `TI` và `T1` vẫn là cột riêng dù bản xem trước hiển thị cả hai là tiêu đề. Dấu nháy đơn ở đầu bảo vệ văn bản có thể bị bảng tính hiểu là công thức.

## Chuẩn bị tổng quan tài liệu

Sắp xếp bảng theo năm hoặc thêm cột quyết định đưa vào và ghi chú. Giữ tệp RIS làm thư viện tham khảo gốc. Với BibTeX hoặc trích dẫn có định dạng, dùng [công cụ chuyển đổi thư mục](/vi/tools/bibliography-converter/). Để kiểm tra DOI trùng trước khi sàng lọc, dùng [công cụ xóa trùng CSV](/vi/tools/csv-duplicate-remover/).
