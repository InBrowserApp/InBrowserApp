## Cách sửa JSON không hợp lệ

Dán văn bản hoặc mở tệp UTF-8, rồi chọn **Sửa JSON**. So sánh kết quả với dữ liệu đầu vào. Bật **Hiện thay đổi** để xem phần thêm được gạch chân và phần xóa được gạch ngang. **Sao chép JSON** và **Tải JSON xuống** luôn dùng kết quả sạch, kể cả khi đang hiện bản so sánh. Việc sửa diễn ra cục bộ trong trình duyệt.

## Có thể sửa những lỗi JSON nào?

Ví dụ, `{name: 'Ada', active: True,}` trở thành `{"name": "Ada", "active": true}`. Công cụ đặt khóa trong dấu ngoặc kép, đổi dấu nháy đơn thành dấu ngoặc kép, chuyển giá trị Boolean và xóa dấu phẩy cuối. Công cụ cũng có thể xóa chú thích và dấu bao khối mã Markdown, thêm dấu phẩy thiếu và đóng một số mảng hoặc đối tượng chưa hoàn tất.

Nếu phản hồi API kết thúc giữa một mảng, dấu ngoặc đóng có thể giúp dữ liệu hợp lệ trở lại. Nó không thể khôi phục các bản ghi bị thiếu. Hãy kiểm tra mục cuối với nguồn trước khi nhập kết quả. Nếu thấy số dòng và cột, hãy kiểm tra vị trí đó và giá trị trước nó trong bản gốc, rồi thử lại.

## Việc sửa có thay đổi dữ liệu của tôi không?

JSON hợp lệ được giữ nguyên. Số như `9007199254740993` giữ nguyên các chữ số vì công cụ trả về văn bản thay vì dựng lại từ số JavaScript. Các ứng dụng khác có thể làm tròn mã định danh lớn khi đọc tệp.

Với dữ liệu không hợp lệ, [jsonrepair](https://github.com/josdejong/jsonrepair) suy đoán một cách sửa có thể áp dụng. Công cụ kiểm tra xem kết quả có thể phân tích thành JSON hay không. Một chuỗi cũng là JSON hợp lệ và khóa lặp có thể vượt qua bước kiểm tra này. Hãy xem lại các giá trị và cấu trúc trước khi sử dụng. Nếu hệ thống yêu cầu trường hoặc kiểu cụ thể, hãy xác thực kết quả theo JSON Schema của hệ thống đó.
