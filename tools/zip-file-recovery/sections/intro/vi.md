## Khôi phục tệp từ ZIP bị hỏng

1. Dùng **Chọn tệp ZIP** hoặc thả tệp nén vào công cụ. Trình duyệt quét tệp nén ngay trên thiết bị của bạn.
2. Xem mục **Tệp đã khôi phục**. Đây là các tệp đã được đọc trọn vẹn và vượt qua bước kiểm tra của bộ giải mã ZIP. Những mục đã xác định là không đọc được sẽ xuất hiện riêng.
3. Tải từng tệp hoặc chọn **Tải bản ZIP mới** để lưu tất cả trong cùng một tệp nén, kèm đường dẫn thư mục.

## Những tệp nào vẫn có thể khôi phục?

Ở cuối tệp ZIP có một danh mục liệt kê nội dung bên trong. Nếu quá trình tải xuống dừng trước khi tới danh mục này, phần dữ liệu đã tải có thể vẫn chứa thông tin đầu tệp (header) đọc được và dữ liệu đầy đủ của một số tệp. Ví dụ, nếu đang tải một ZIP gồm ba tệp mà quá trình bị ngắt ở giữa tệp thứ ba, thường vẫn lấy lại được hai tệp đầu.

ZIP mới chỉ chứa các tệp có đủ dữ liệu nén và có mã kiểm tra (checksum) khớp với giá trị đã lưu. Nếu bộ giải mã đọc tiếp được sau một mục bị hỏng, các tệp nguyên vẹn nằm sau mục đó cũng có thể được khôi phục. Nếu một tệp có trong danh mục lại vắng mặt trong kết quả, hãy thử bản sao khác của tệp nén hoặc tải nốt tệp gốc.
