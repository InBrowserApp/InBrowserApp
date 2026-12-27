## Xóa khoảng trắng thừa mà vẫn giữ dấu xuống dòng

Dán văn bản từ trang web, tệp PDF hoặc bảng tính. Theo mặc định, công cụ xóa khoảng trắng ở hai đầu mỗi dòng và gộp các khoảng trắng thông thường liên tiếp thành một. Ví dụ, `Trà   xanh` trở thành `Trà xanh`. Thứ tự dòng, dòng trống và dấu xuống dòng cuối cùng được giữ nguyên. Sao chép kết quả hoặc tải xuống dưới dạng tệp văn bản UTF-8. Mọi thao tác xử lý đều diễn ra trong trình duyệt.

## Làm sạch từng ô mà không làm lệch cột

Khi bạn sao chép một vùng từ Excel hoặc Google Trang tính, bảng nhớ tạm thường dùng ký tự tab để ngăn cách các ô và dấu xuống dòng để tách các hàng. Giữ tùy chọn đổi tab ở trạng thái tắt để xử lý riêng từng ô. Hai tab liên tiếp vẫn đánh dấu một cột trống nên bạn có thể dán kết quả vào đúng vùng ban đầu. Dữ liệu được xử lý dưới dạng văn bản thuần túy, nên hãy kiểm tra bản xem trước nếu trong ô có ký tự tab hoặc dấu xuống dòng.

Để chuyển bảng thành các dòng văn bản thuần túy, hãy đổi tab thành khoảng trắng và giữ tùy chọn gộp khoảng trắng. Nếu chỉ muốn xóa khoảng trắng ở đầu và cuối, hãy tắt cả tùy chọn gộp và thay khoảng trắng không ngắt. Khi xử lý mã hoặc dữ liệu có độ rộng cố định, hãy kiểm tra cách thụt lề và căn chỉnh trong bản xem trước.

## Vì sao vẫn còn khoảng trắng sau khi dùng TRIM?

Hàm TRIM trong Excel xử lý khoảng trắng thông thường (`U+0020`). Trang web thường dùng khoảng trắng không ngắt (`U+00A0`) để giữ số và đơn vị trên cùng một dòng. Công cụ này có thể thay ký tự đó và khoảng trắng hẹp không ngắt (`U+202F`) trước khi xóa khoảng trắng ở hai đầu. Tắt tùy chọn này để giữ nguyên quy tắc ngắt dòng.

Các ký tự khác như khoảng trắng toàn chiều rộng và dấu có độ rộng bằng không vẫn được giữ nguyên. Dùng [Trình kiểm tra ký tự ẩn Unicode](../unicode-invisible-character-checker/) để tìm dấu ẩn hoặc [Xóa dấu ngắt dòng](../remove-line-breaks/) để nối các câu bị ngắt.
