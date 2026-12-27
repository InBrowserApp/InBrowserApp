## Chuyển tham số URL sang JSON

Dán chuỗi truy vấn, nội dung biểu mẫu được mã hóa bằng `application/x-www-form-urlencoded` hoặc URL HTTP hay HTTPS đầy đủ. Kết quả cập nhật khi bạn nhập. Chỉ phần truy vấn được chuyển đổi; địa chỉ trang và phần phân mảnh sau `#` bị bỏ qua. Việc chuyển đổi diễn ra trong trình duyệt, không mở URL hay tải dữ liệu lên.

Ví dụ, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` trở thành `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Điều này hữu ích khi tái tạo yêu cầu API hoặc kiểm tra bộ lọc nhận nhiều giá trị.

- Dấu cộng biểu thị dấu cách. Dùng `%2B` cho dấu cộng nguyên văn, `%26` cho dấu và trong giá trị và `%23` cho dấu thăng. Giá trị được giải mã một lần bằng UTF-8.
- Khóa không có giá trị như `flag` hoặc `flag=` tạo ra chuỗi rỗng. Số và boolean vẫn là văn bản, nên ID như `007` giữ các số không ở đầu.
- Các khóa lặp tạo thành mảng theo thứ tự xuất hiện của giá trị. Dấu ngoặc vuông và dấu chấm là một phần của khóa. Ví dụ, `item[]=a&item[]=b` tạo ra `{"item[]":["a","b"]}`.

## Chuyển JSON trở lại chuỗi truy vấn

Dùng “Đổi chiều” để đưa kết quả vào ô nhập, hoặc đổi chiều trước khi dán JSON. Nhập đối tượng phẳng như `{"active":true,"id":[7,8]}`. Kết quả là `active=true&id=7&id=8` không có dấu hỏi ở đầu. Dùng [công cụ tạo URL](../url-parser-builder/) để kết hợp với địa chỉ trang.

Mảng trở thành các tham số lặp. Đối tượng lồng nhau, null và mảng rỗng không có một cách biểu diễn biểu mẫu chuẩn duy nhất. Chọn định dạng API yêu cầu trước khi chuyển đổi. Để nhúng chuỗi JSON vào một tham số, hãy dùng [công cụ mã hóa thành phần URL](../url-component-encoder-decoder/).

## Điều gì thay đổi khi chuyển đổi qua lại?

Một giá trị đơn trở thành chuỗi ngay cả khi ban đầu là số hoặc mảng một phần tử. Các giá trị cùng khóa được nhóm lại và dấu cách được viết thành `+`. Cách viết và thứ tự tham số có thể thay đổi. Giữ URL gốc nếu dịch vụ yêu cầu khớp chính xác, chẳng hạn với liên kết tải xuống có chữ ký.
