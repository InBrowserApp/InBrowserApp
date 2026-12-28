## So sánh hai tệp ngôn ngữ JSON

Dán văn bản gốc vào trường ngôn ngữ nguồn và bản dịch vào trường bản dịch, hoặc mở hai tệp JSON UTF-8. Trên màn hình nhỏ, nguồn xuất hiện trước. Báo cáo cập nhật khi bạn chỉnh sửa. Chọn một danh mục để lọc danh sách, sau đó sao chép mọi vấn đề phù hợp, kể cả những dòng chưa hiển thị. Cả hai tệp đều nằm trong trình duyệt.

## Tìm khóa bản dịch bị thiếu

Nếu nguồn chứa `{"menu":{"save":"Save"}}` và bản dịch chứa `{"menu":{}}`, đường dẫn bị thiếu là `$["menu"]["save"]`. Khóa có tên `menu.save` hiển thị là `$["menu.save"]`. Chữ hoa và chữ thường được phân biệt. Chỉ số mảng bắt đầu từ không. Nếu thiếu cả nhóm, báo cáo chỉ liệt kê nhóm đó một lần.

Khóa thừa chỉ xuất hiện trong bản dịch. Bản dịch trống là chuỗi rỗng hoặc chỉ chứa khoảng trắng tại nơi nguồn có văn bản. Thay chuỗi bằng số, đối tượng, mảng hoặc `null` sẽ làm thay đổi kiểu. Phải sửa các khóa trùng trong cùng đối tượng trước khi so sánh.

## Kiểm tra phần giữ chỗ trong thông điệp đã dịch

Đổi `Hello, {{name}}!` thành `Bonjour, {{nom}} !` cũng làm đổi biến mà ứng dụng tìm kiếm. Trình kiểm tra so sánh các token đơn giản như `{{name}}`, `{count}` và `{0}`. Token có thể đổi vị trí, nhưng tên, kiểu dấu ngoặc nhọn và số lần xuất hiện phải khớp nhau.

Các thay đổi câu chữ thông thường được bỏ qua. Hãy kiểm tra riêng ngữ pháp, quy tắc số nhiều và thông điệp ICU phức tạp. Để so sánh đầy đủ các giá trị, dùng [Đường dẫn khác biệt JSON](/vi/tools/json-diff-path/). Với tệp dịch song ngữ, dùng [Trình kiểm tra bản dịch XLIFF / PO](/vi/tools/xliff-po-translation-checker/).
