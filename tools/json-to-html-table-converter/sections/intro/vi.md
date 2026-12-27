## Chuyển mảng JSON thành bảng HTML

Dán một mảng đối tượng hoặc mở tệp JSON mã hóa UTF-8. Mỗi đối tượng trở thành một hàng, mỗi trường trở thành tiêu đề cột. Nếu phản hồi API chứa danh sách trong một trường như `data`, hãy dùng [công cụ định dạng JSON](../json-formatter/) để tìm và chỉ sao chép mảng đó.

Ví dụ, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` tạo ra hai hàng và ba cột. Điểm của Maya vẫn là `0`. Leo không có điểm nên ô tương ứng để trống. Giá trị `null` được chỉ định rõ sẽ hiện dưới dạng văn bản. ID số dài giữ nguyên mọi chữ số.

## Cách trường lồng nhau trở thành cột

Khi bật mở rộng, `{"contact":{"city":"Oslo"}}` tạo ra cột tên `contact.city`. Dấu chấm có sẵn trong tên trường được thêm dấu gạch chéo ngược để phân biệt các đường dẫn. Tắt mở rộng để giữ mỗi đối tượng lồng nhau ở dạng JSON gọn. Mảng luôn nằm trong một ô.

## Sao chép bảng hoặc tải trang

Kiểm tra bản xem trước, rồi sao chép đoạn `<table>` vào mã nguồn HTML của báo cáo hoặc bài đăng blog. Tiêu đề cột dùng `<th scope="col">` để trình đọc màn hình liên kết tiêu đề với các ô dữ liệu. Công cụ ghi `A&B` thành `A&amp;B`, xử lý thẻ như văn bản và chuyển dấu xuống dòng thành `<br>`. CSS của trang quyết định hình thức bảng.

Tải tệp HTML độc lập để mở trực tiếp trong trình duyệt. Với README, hãy dùng [JSON sang bảng Markdown](../json-to-markdown-table-converter/). Với ô bảng tính, hãy dùng [CSV sang bảng HTML](../csv-to-html-table-converter/).

Việc chuyển đổi chạy cục bộ. Giới hạn là 64 KiB đầu vào UTF-8, 50 cột và 2.000 ô dữ liệu, kể cả ô trống.
