## Làm phẳng JSON thành đường dẫn khóa

Dán phản hồi API hoặc mở tệp UTF-8. **Làm phẳng** chuyển các trường lồng nhau thành một đối tượng JSON. Ví dụ `{"user":{"name":"Maya"},"tags":["web","app"]}` trở thành `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Việc này giúp so sánh trường giữa các phản hồi hoặc chỉnh khóa bản dịch. Để đưa bản ghi vào cột bảng tính, dùng [công cụ chuyển JSON sang CSV](/vi/tools/json-to-csv-converter/).

## Khôi phục đối tượng và mảng

Chọn **Khôi phục** để dựng lại JSON lồng nhau từ đối tượng phẳng, hoặc dùng kết quả làm đầu vào để đảo ngược chuyển đổi. Dấu chấm phân cách các khóa đối tượng. Chỉ số mảng bắt đầu từ 0 và nằm trong ngoặc vuông. Mảng cấp cao nhất dùng đường dẫn như `[0].name`. Đường dẫn `items.0` chỉ khóa đối tượng tên `0`, còn `items[0]` chỉ phần tử mảng.

Với khóa chứa dấu chấm, ngoặc vuông hoặc tên rỗng, dùng khóa trong dấu ngoặc kép đặt trong ngoặc vuông. Ví dụ `["a.b"]` biểu thị một khóa. Trong JSON cần escape dấu ngoặc kép như `{"[\"a.b\"]":1}`. Công cụ giữ số lớn, null, đối tượng rỗng và mảng rỗng. Mảng gốc rỗng vẫn là `[]`.

## Vì sao chuyển đổi có thể thất bại?

Mỗi giá trị phẳng phải là giá trị vô hướng, đối tượng rỗng hoặc mảng rỗng. Khóa trùng, chỉ số mảng bị thiếu và xung đột như đồng thời có `a` và `a.b` bị từ chối để tránh mất dữ liệu. Dùng [công cụ định dạng JSON](/vi/tools/json-formatter/) để kiểm tra đầu vào. Mọi xử lý diễn ra trong trình duyệt. Đầu vào và đầu ra mỗi bên tối đa 1 MiB, 64 cấp và 50.000 nút.
