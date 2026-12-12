## Cách xác minh mã kiểm tra của tệp

Chọn trình cài đặt, ảnh ISO, tệp lưu trữ hoặc bản sao lưu cần kiểm tra. Sao chép mã kiểm tra từ trang phát hành hoặc tệp mã kiểm tra của nhà phát hành, dán vào **Mã kiểm tra được công bố** và chọn **Xác minh mã kiểm tra**. Công cụ nhận diện thuật toán và so sánh mã kiểm tra với các byte của tệp. Tệp được đọc trên thiết bị của bạn mà không tải lên.

## Có thể dán những định dạng mã kiểm tra nào?

Công cụ chấp nhận giá trị MD5, SHA-1, SHA-256, SHA-384 và SHA-512 ở dạng thập lục phân, viết hoa hoặc viết thường. Bạn cũng có thể dán một dòng như `SHA256 (release.zip) = …` hoặc mã băm và tên tệp từ `sha256sum`. Nếu dán danh sách như `SHA256SUMS`, công cụ sẽ tìm mục ứng với tên tệp đã chọn. Nếu đã đổi tên tệp tải xuống, hãy chỉ dán riêng dòng gốc của tệp.

## Xác minh thư mục bằng SHA256SUMS

Chọn **Nhiều tệp** và chọn thư mục chứa các tệp tải xuống. Mở tệp mã kiểm tra UTF-8 của nhà phát hành hoặc dán danh sách, rồi chọn **Xác minh tệp**. Bạn cũng có thể chọn từng tệp nếu danh sách chỉ chứa tên tệp. Quá trình xử lý diễn ra trong trình duyệt.

Ví dụ, nếu danh sách chứa `images/disk.iso` và `docs/guide.pdf`, hãy chọn thư mục chứa cả `images` và `docs`. Đường dẫn phân biệt chữ hoa chữ thường và dùng dấu gạch chéo xuôi. Tiền tố `./` là tùy chọn. Các tệp cùng tên trong những thư mục khác nhau được kiểm tra riêng. Dòng trống và chú thích bắt đầu bằng `#` được bỏ qua.

Báo cáo liệt kê một kết quả cho mỗi đường dẫn và thuật toán. Kết quả thiếu nghĩa là không có tệp đã chọn nào khớp đường dẫn. Tệp không đọc được không thể được kiểm tra. Các tệp ngoài danh sách được đếm và bỏ qua, kể cả chính tệp mã kiểm tra nếu bạn đã chọn. Dùng **Chỉ hiện vấn đề** để xem các khác biệt hoặc **Tải báo cáo CSV** để lấy tất cả mã kiểm tra được liệt kê và giá trị đã tính.

## Mã kiểm tra khớp nhau có nghĩa là gì?

Kết quả khớp xác nhận tệp tạo ra cùng mã băm với giá trị tham chiếu bạn đã nhập. Khi xác minh tệp tải xuống, hãy lấy giá trị tham chiếu từ nhà phát hành và ưu tiên SHA-256 hoặc thuật toán mạnh hơn nếu có. MD5 và SHA-1 hữu ích khi kiểm tra tệp cũ với các bản ghi hiện có. Nếu nhà phát hành ký mã kiểm tra, hãy xác minh chữ ký để xác định nguồn của giá trị tham chiếu. [Hướng dẫn xác minh tải xuống của Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) giải thích cách kết hợp kiểm tra chữ ký và mã kiểm tra.

## Tại sao mã kiểm tra không khớp?

Đảm bảo giá trị tham chiếu dành cho cùng bản phát hành, hệ điều hành và kiến trúc. So sánh tệp vừa tải xuống trước khi giải nén hoặc chỉnh sửa. Nếu giá trị tham chiếu đúng, hãy tải lại tệp từ nhà phát hành và kiểm tra lại. Nếu vẫn không khớp, các byte tải xuống vẫn khác với giá trị tham chiếu.
