## Cách chuyển bảng Markdown sang CSV

Dán mã Markdown gốc từ README, ghi chú hoặc câu trả lời trong cuộc trò chuyện. Bạn cũng có thể mở tệp `.md` mã hóa UTF-8. Nếu có nhiều bảng, hãy dựa vào tiêu đề cột để chọn bảng cần dùng. Bản xem trước hiển thị tối đa 10 hàng. Khi sao chép hoặc tải xuống, bạn nhận được toàn bộ bảng đã chọn, gồm cả hàng tiêu đề.

Bảng ví dụ có hai cột. Dấu hai chấm ở hàng phân cách giúp căn phải cột số lượng trong Markdown.

```markdown
| Mặt hàng        | Số lượng |
| --------------- | -------: |
| Trà xanh, 100 g |        2 |
| Cà phê          |        3 |
```

CSV bỏ qua hàng định dạng căn lề. Dấu phẩy trong tên mặt hàng đầu tiên nằm trong cặp dấu ngoặc kép nên không tách thành cột mới.

```csv
"Mặt hàng","Số lượng"
"Trà xanh, 100 g","2"
"Cà phê","3"
```

## Vì sao không thấy bảng hoặc bảng bị tách thành nhiều cột hơn?

Dùng bảng kiểu GitHub với dấu gạch đứng để chia cột. Hàng tiêu đề và hàng phân cách phải có cùng số cột. Chừa một dòng trống trước và sau bảng để tách bảng khỏi văn bản xung quanh. Bảng trong khối mã được xem là ví dụ, nên hãy bỏ các dấu huyền ngược bao quanh khối mã trước khi chuyển đổi. Nếu bạn sao chép bảng đang hiển thị trên trang web, hãy dùng công cụ [Chuyển bảng HTML sang CSV](/vi/tools/html-to-csv-converter/).

Viết `A \| B` để giữ dấu gạch đứng trong ô. Đặt dấu gạch chéo ngược trước dấu gạch đứng ngay cả trong mã nội dòng. Công cụ giữ lại chữ hiển thị của liên kết và nội dung mã nội dòng, bỏ các ký hiệu nhấn mạnh và viết mỗi dấu ngoặc kép bên trong trường CSV thành hai dấu liên tiếp.

## Mở tệp trong ứng dụng bảng tính

Tệp tải xuống có dấu thứ tự byte UTF-8 (BOM) giúp ứng dụng bảng tính nhận diện đúng tiếng Việt và các ngôn ngữ khác. Giá trị giống công thức được thêm dấu nháy đơn ở đầu. Khi nhập mã định danh, hãy chọn kiểu văn bản để giữ các số 0 ở đầu. Dùng [Trình chỉnh sửa CSV](/vi/tools/csv-editor/) để sửa dữ liệu hoặc [Trình chỉnh sửa bảng Markdown](/vi/tools/markdown-table-editor/) để chuyển ngược từ CSV sang Markdown.
