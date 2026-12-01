## Kiểm tra chuỗi chứng chỉ PEM

Mở bộ chứng chỉ PEM như `fullchain.pem` hoặc dán các khối chứng chỉ. Đặt chứng chỉ máy chủ (chứng chỉ lá) ở đầu, sau đó là các chứng chỉ CA trung gian sao cho mỗi chứng chỉ đứng ngay sau chứng chỉ mà nó phát hành. Nếu có chứng chỉ gốc, bạn có thể thêm vào khối cuối cùng. Chọn **Kiểm tra chuỗi** để xem bên phát hành, thời hạn hiệu lực theo UTC và kết quả xác minh chữ ký của từng chứng chỉ.

## Tìm chứng chỉ của bên phát hành bị thiếu hoặc không khớp

Công cụ kiểm tra từng chứng chỉ dựa trên chứng chỉ ngay sau nó trong bộ. Nếu tên bên phát hành không khớp, hãy kiểm tra thứ tự và xem có thiếu chứng chỉ trung gian nào không. Nếu tên khớp nhưng xác minh chữ ký thất bại, có thể bạn đang dùng chứng chỉ bên phát hành trùng tên nhưng dùng khóa khác. Công cụ cũng kiểm tra ràng buộc cơ bản CA, quyền dùng khóa để ký chứng chỉ nếu được khai báo, và giới hạn độ dài đường dẫn của bên phát hành.

Máy chủ TLS thường gửi chứng chỉ lá và các chứng chỉ trung gian. Nếu bên phát hành chứng chỉ cuối cùng nằm ngoài bộ này, hãy xác định xem chứng chỉ thiếu là chứng chỉ trung gian mà máy chủ cần gửi hay chứng chỉ gốc mà máy khách đã tin cậy. Chữ ký tự ký hợp lệ xác nhận chứng chỉ được ký bằng chính khóa của nó. Việc máy khách tin cậy chứng chỉ đó phụ thuộc vào các điểm neo tin cậy được cấu hình.

## Hiểu thời hạn hiệu lực và độ tin cậy

Thời hạn hiệu lực được đối chiếu với giờ hiện tại trên thiết bị của bạn. Những kiểm tra này giúp chẩn đoán vấn đề trong bộ chứng chỉ PEM. Kho chứng chỉ tin cậy của máy khách, tên máy chủ, mục đích của chứng chỉ, thông tin thu hồi và các chính sách đường dẫn khác đều ảnh hưởng đến việc ứng dụng cụ thể có chấp nhận chuỗi hay không. Bộ chứng chỉ chỉ được xử lý trong trình duyệt. Xem [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) về cấu hình chứng chỉ và [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) để kiểm tra với kho chứng chỉ tin cậy do bạn chỉ định.
