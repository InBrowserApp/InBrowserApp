## Cách đổi tab thành dấu cách

Dán mã và đặt độ rộng tab giống trình soạn thảo. Tùy chọn **Chỉ thụt lề** chỉ đổi dấu cách và tab đứng trước ký tự khác đầu tiên trên mỗi dòng. Tab trong chú thích, nội dung và trường dữ liệu được giữ nguyên. Tắt tùy chọn để đổi cả tab giữa các cột trong báo cáo văn bản thuần túy.

Với phông đơn cách, hai văn bản có thể trông giống nhau. Xem số tab đã thay đổi bên dưới kết quả. Sao chép văn bản hoặc tải tệp UTF-8. Trình duyệt chuẩn hóa ký tự xuống dòng thành LF.

## Vì sao một tab có thể thành ít hơn bốn dấu cách?

Khi độ rộng là 4, các điểm dừng tab nằm ở cột 4, 8, 12 và tiếp tục như vậy, đếm từ 0. Tab đưa con trỏ tới điểm dừng kế tiếp. `→` là một tab và `·` là một dấu cách.

- `→item` thành `····item`.
- `··→item` cũng thành `····item` vì hai cột đầu đã có dấu cách.
- Khi tắt giới hạn thụt lề, `name→42` thành `name····42`. Tab di chuyển từ cột 4 đến cột 8.

## Đổi dấu cách trở lại thành tab

Chọn **Dấu cách thành tab** để rút gọn các chuỗi dấu cách thông thường. Với độ rộng 4, sáu dấu cách đầu dòng thành một tab và hai dấu cách. Dấu cách đơn giữa các từ vẫn giữ nguyên. Đổi ngược lại sẽ khôi phục vị trí cột, dù tổ hợp tab và dấu cách có thể khác.

Mỗi điểm mã Unicode được tính là một cột. Trình dòng lệnh có thể hiển thị ký tự rộng, emoji và dấu kết hợp khác đi. Công cụ xử lý đầu vào như văn bản thuần túy. Kiểm tra chuỗi ký tự trong mã, tệp phân tách bằng tab và lệnh trong Makefile trước khi lưu vì tab có thể mang ý nghĩa riêng.

[Tìm ký tự vô hình](../unicode-invisible-character-checker/) hoặc [xóa dấu cách thừa](../remove-extra-spaces/) trong đoạn văn.
