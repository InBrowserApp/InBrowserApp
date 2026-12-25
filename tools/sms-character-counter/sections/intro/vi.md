## Một SMS chứa được bao nhiêu ký tự?

Dán bản nháp để xem mã hóa và số đoạn SMS ước tính. Điện thoại có thể hiển thị nhiều đoạn thành một tin nhắn, nhưng nhà cung cấp có thể tính phí từng đoạn.

| Mã hóa           | Một SMS | Mỗi đoạn của SMS dài |
| ---------------- | ------: | -------------------: |
| GSM-7            |     160 |                  153 |
| Unicode (UTF-16) |      70 |                   67 |

Giới hạn được tính theo đơn vị mã hóa. Tin nhắn dài cần phần đầu trong mỗi đoạn để điện thoại ghép lại. Ví dụ, 161 chữ cái tiếng Anh thông thường cần hai đoạn, còn 145 đơn vị trong đoạn thứ hai.

## Vì sao biểu tượng cảm xúc hoặc dấu nháy cong làm thay đổi số lượng

Hầu hết chữ cái tiếng Anh, chữ số và dấu cách dùng một đơn vị GSM-7. Các ký tự mở rộng như `€`, `^`, `{` và `}` dùng hai đơn vị. 159 chữ cái theo sau bởi `€` cần hai đoạn.

Chỉ một ký tự ngoài GSM-7 sẽ chuyển toàn bộ bản nháp sang Unicode. Ví dụ, thay dấu nháy đơn thẳng bằng `’` trong tin nhắn tiếng Anh 80 ký tự có thể khiến một đoạn thành hai. Mỗi chữ Hán trong `你好` dùng một đơn vị UTF-16. Biểu tượng 🙂 dùng hai đơn vị và biểu tượng ghép có thể dùng nhiều hơn.

Chọn ký tự trong danh sách để tìm vị trí xuất hiện đầu tiên. Bộ đếm liệt kê tối đa sáu ví dụ khác nhau. Để kiểm tra khoảng trắng ẩn, dùng [Trình kiểm tra ký tự ẩn Unicode](/vi/tools/unicode-invisible-character-checker/).

## Ước tính bao gồm những gì

Bộ đếm giữ nguyên các ký tự hai đơn vị và tính mỗi dấu xuống dòng trong trình soạn thảo một lần. Công cụ dùng bảng chữ cái GSM mặc định, đếm Unicode theo đơn vị UTF-16 và xếp từng điểm mã vào các đoạn. Nhà cung cấp có thể xử lý biểu tượng ghép khác đi, thay dấu câu, thêm nội dung từ chối nhận hoặc dùng phần đầu khác. Hãy kiểm tra tin nhắn cuối cùng với nhà cung cấp trước khi gửi hàng loạt.
