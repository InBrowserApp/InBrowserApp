## Sắp xếp khóa JSON trước khi so sánh tệp

Dán JSON hoặc mở tệp UTF-8. Theo mặc định, các khóa được sắp xếp tăng dần. Chọn giảm dần để đảo thứ tự so sánh trong mọi đối tượng. Sao chép kết quả đã định dạng hoặc tải tệp JSON. Việc xử lý diễn ra trong trình duyệt của bạn.

Ví dụ, `{"z":2,"a":[{"y":1,"b":0},3]}` trở thành `{"a":[{"b":0,"y":1},3],"z":2}` với phần thụt lề được thêm vào. Đối tượng trong mảng cũng được sắp xếp. Số `3` vẫn ở vị trí thứ hai vì thứ tự mảng có thể mang ý nghĩa.

Áp dụng cùng thứ tự cho cả hai phiên bản tệp cấu hình trước khi dùng [So sánh văn bản](../text-diff/). Điều này giúp dễ phát hiện các giá trị thay đổi. Để chỉ thay đổi khoảng trắng, hãy dùng [Định dạng JSON](../json-formatter/).

## Tên thuộc tính được so sánh như thế nào?

Công cụ so sánh tên đã giải mã theo đơn vị mã UTF-16, có phân biệt chữ hoa và chữ thường. Theo thứ tự tăng dần, `"10"` đứng trước `"2"` và `"Z"` đứng trước `"a"`. Thứ tự giống nhau ở mọi ngôn ngữ giao diện. Chuỗi giữ nguyên các chuỗi escape, còn các số như `9007199254740993`, `-0` và `1.20e+3` giữ nguyên cách viết ban đầu.

## Tại sao đầu vào bị từ chối?

Tên trùng lặp có thể khiến trình đọc JSON bỏ một giá trị. Trong cùng một đối tượng, `"a"` và `"\u0061"` là cùng một khóa. Hãy xử lý các tên trùng trước khi sắp xếp. Mỗi đối tượng trong mảng vẫn có thể có khóa `"a"` riêng.

Hãy dùng JSON nghiêm ngặt với dấu ngoặc kép. Với chú thích, dấu phẩy cuối hoặc dấu ngoặc kép bị thiếu, hãy xem các thay đổi do [Sửa JSON](../json-repair/) đề xuất. Giới hạn là 1 MiB đầu vào, 50.000 giá trị bao gồm cả cấu trúc chứa, 64 cấp lồng nhau và 2 MiB đầu ra đã định dạng. Việc thụt lề có thể khiến tệp lồng sâu lớn hơn nhiều.
