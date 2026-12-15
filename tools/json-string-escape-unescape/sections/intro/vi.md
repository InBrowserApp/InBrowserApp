## Cách escape văn bản để dùng trong JSON

Nhập hoặc dán nội dung vào ô **Văn bản thuần túy**. Ô **Chuỗi JSON** hiển thị giá trị đầy đủ có dấu ngoặc kép ở hai đầu. Bạn có thể dán giá trị này ngay sau một khóa như `"message":`. Ví dụ, `Cô ấy nói "Xin chào".` trở thành `"Cô ấy nói \"Xin chào\"."`. Chọn **Sao chép chuỗi** để sao chép đúng nội dung đang hiển thị. Văn bản của bạn chỉ nằm trong thẻ trình duyệt này.

Dấu ngoặc kép trở thành `\"`, dấu gạch chéo ngược trở thành `\\`, ký tự xuống dòng trở thành `\n` và tab trở thành `\t`. Đường dẫn Windows `C:\notes\plan.txt` trở thành `"C:\\notes\\plan.txt"`. Viết hai dấu gạch chéo ngược liên tiếp giúp phần `\n` ở đầu đường dẫn không bị hiểu là ký tự xuống dòng. Chữ cái thông thường và biểu tượng cảm xúc có thể giữ nguyên trong JSON.

## Cách unescape chuỗi JSON để lấy lại văn bản

Dán giá trị từ nhật ký hoặc phản hồi API vào ô **Chuỗi JSON**. Bạn có thể giữ dấu ngoặc kép ở hai đầu hoặc chỉ dán nội dung bên trong. Cả `"first\nsecond"` và `first\nsecond` đều cho kết quả gồm hai dòng. Chọn **Sao chép** để sao chép hai dòng đó mà không kèm dấu ngoặc kép bên ngoài.

Mỗi lần chuyển đổi, công cụ chỉ giải mã một lớp escape. Ví dụ, `"first\\nsecond"` cho ra một dòng duy nhất là `first\nsecond`, trong đó dấu gạch chéo ngược đứng ngay trước chữ `n`. Nếu có lỗi, hãy kiểm tra xem có chuỗi escape nào chưa hoàn chỉnh, ký tự xuống dòng được nhập trực tiếp hoặc dấu ngoặc kép chưa được escape hay không. Một chuỗi escape Unicode như `\u00E9` cần bốn chữ số thập lục phân.

## Cách đặt tài liệu JSON bên trong một giá trị JSON khác

Một số API yêu cầu một chuỗi chứa toàn bộ tài liệu JSON. Dán `{"id":42}` vào ô **Văn bản thuần túy** để nhận `"{\"id\":42}"`. Công cụ xử lý tài liệu như văn bản nên giữ nguyên khoảng trắng, ký tự xuống dòng và cách viết các số. Công cụ không kiểm tra tính hợp lệ hay định dạng lại tài liệu bên trong.

Dùng [Trình định dạng JSON](/vi/tools/json-formatter/) để kiểm tra và thụt lề cho toàn bộ đối tượng hoặc mảng. Để chuyển chữ cái sang ký hiệu điểm mã Unicode như `U+00E9`, hãy dùng [Mã hóa / giải mã escape Unicode](/vi/tools/unicode-escape-unescape/).
