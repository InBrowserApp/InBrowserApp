## Chuyển văn bản sang nhị phân và ngược lại

Nhập vào một trong hai ô. Văn bản trở thành chuỗi byte UTF-8 viết bằng số 0 và 1. Dán chuỗi nhị phân để giải mã theo chiều ngược lại. Dùng **Bỏ dấu cách** để tạo chuỗi liên tục hoặc **Nhóm theo byte** để chia thành các nhóm 8 bit. Việc chuyển đổi chạy trong trình duyệt.

Ví dụ, `Hi` trở thành `01001000 01101001`. Byte đầu là 72 ở hệ thập phân, mã ASCII của `H`. Byte thứ hai là 105, mã của `i`. Giữ các số 0 đầu để mỗi byte có tám bit.

## Một ký tự có bao nhiêu bit?

Mỗi ký tự ASCII dùng một byte trong UTF-8. Các ký tự Unicode khác có thể cần nhiều hơn. Ví dụ, `é` trở thành `11000011 10101001` và `😀` dùng bốn byte, tức 32 bit. Một ký hiệu nhìn thấy cũng có thể chứa nhiều điểm mã Unicode.

Dấu cách trong văn bản là dữ liệu và trở thành `00100000`. Dấu cách, tab và xuống dòng trong ô nhị phân là dấu phân cách và được bỏ qua khi giải mã. Khi chỉnh sửa văn bản, dấu xuống dòng CRLF và CR được chuẩn hóa thành LF.

## Vì sao không giải mã được chuỗi nhị phân?

Kiểm tra số bit có phải bội số của tám và các byte có tạo thành UTF-8 hợp lệ không. Ví dụ, `11111111` là một byte đầy đủ nhưng không thể xuất hiện trong văn bản UTF-8. Công cụ xử lý tối đa 65.536 byte mỗi lần.

Để chuyển số như `72` sang hệ hai, hãy dùng [công cụ chuyển đổi hệ cơ số](/vi/tools/number-base-converter/). Ở đây văn bản `72` là hai ký tự nên tạo ra `00110111 00110010`. Để biểu diễn byte bằng văn bản gọn hơn, hãy thử [Base64](/vi/tools/base64-encoder-decoder/).
