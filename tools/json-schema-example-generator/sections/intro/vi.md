## Tạo dữ liệu JSON mẫu từ schema

Dán JSON Schema hoặc mở tệp JSON mã hóa UTF-8, rồi chọn **Tạo JSON mẫu**. Công cụ tạo một mẫu và kiểm tra mẫu đó theo schema trước khi hiển thị. Bạn có thể sao chép hoặc tải JSON để dùng trong tài liệu API, dữ liệu kiểm thử hoặc trong quá trình phát triển. Cả hai bước tạo và kiểm tra đều diễn ra trong trình duyệt.

## Công cụ chọn giá trị như thế nào

Công cụ xét các thuộc tính và ràng buộc như trường bắt buộc, tập giá trị cho phép, phần tử mảng và định dạng chuỗi phổ biến. Công cụ thử các giá trị trong `examples` hoặc `default` nếu có, rồi có thể tạo giá trị khác nếu các giá trị đó không hợp lệ. Ví dụ, nếu `role` chỉ cho phép `"admin"` và `"member"`, kết quả sẽ dùng một trong hai giá trị này. Tạo lại mẫu để thử một tổ hợp khác.

## Phiên bản schema và tham chiếu

Dùng JSON Schema Draft 7 hoặc 2020-12. Nếu không có `$schema`, công cụ dùng phiên bản 2020-12. Dùng JSON Pointer cục bộ để tham chiếu đến định nghĩa trong cùng một tệp, chẳng hạn `"$ref": "#/$defs/user"`. Nếu công cụ không tìm được mẫu phù hợp, hãy thử một schema đơn giản hơn. Schema vẫn có thể hợp lệ dù công cụ không tìm được giá trị phù hợp.
