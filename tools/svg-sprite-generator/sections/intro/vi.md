## Gộp các biểu tượng SVG thành một sprite

Chọn ít nhất hai tệp SVG hoặc thử ví dụ có sẵn. Công cụ đặt từng biểu tượng trong một phần tử `<symbol>` và đề xuất ID riêng cho mỗi symbol dựa trên tên tệp. Công cụ giữ nguyên viewBox và tỷ lệ khung hình, đồng thời đổi tên các tham chiếu nội bộ để dải chuyển màu, mặt nạ và đường dẫn cắt của các biểu tượng không xung đột. Xem trước kết quả và xóa những biểu tượng bạn không cần.

## Tải sprite và tái sử dụng biểu tượng trong HTML

Tải `sprite.svg` và đặt tệp trên cùng trang web với mã HTML. Dùng nút sao chép cạnh biểu tượng để lấy một phần tử `<svg>` chứa `<use>` tham chiếu đến ID, chẳng hạn `sprite.svg#home`. Chỉnh đường dẫn đến tệp, chiều rộng và chiều cao cho phù hợp với trang. Đoạn mã sao chép đánh dấu biểu tượng là hình trang trí. Nếu biểu tượng tự nó truyền tải thông tin, hãy thêm nhãn văn bản cho phần tử SVG bên ngoài và bỏ `aria-hidden`.

## Chuẩn bị SVG để tạo bộ biểu tượng dùng lại được

Dùng biểu tượng SVG tự chứa, có `viewBox` hoặc kích thước được khai báo rõ. Bạn có thể chuyển các quy tắc CSS tĩnh thành kiểu nội tuyến trên phần tử tương ứng. Nếu kiểu hiển thị phụ thuộc vào truy vấn media hoặc tương tác, hãy chuyển chúng thành thuộc tính SVG tĩnh hoặc kiểu nội tuyến trước khi thêm tệp. Công cụ bỏ qua mã lệnh, siêu dữ liệu của trình biên tập và HTML nhúng. Tệp được xử lý trong trình duyệt.
