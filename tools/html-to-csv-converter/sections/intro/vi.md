## Trích xuất bảng từ trang web

Sao chép bảng trong trình duyệt và dán vào ô nguồn. Nếu bộ nhớ tạm chứa HTML, công cụ dùng mã đó. Nếu chỉ thấy văn bản thuần, hãy sao chép phần tử `<table>` từ mã nguồn trang hoặc mở tệp HTML UTF-8 đã lưu. Chỉ nhập địa chỉ web sẽ không tải trang.

Chọn một bảng nếu có nhiều bảng. Bản xem trước hiển thị tối đa 10 hàng. Bản sao chép hoặc tải xuống chứa mọi hàng của bảng đã chọn, kể cả hàng tiêu đề. Tệp tải có dấu thứ tự byte UTF-8 để bảng tính nhận diện văn bản không phải tiếng Anh.

## Cách ô bảng thành trường CSV

Mỗi `<tr>` trở thành một hàng. Ô chứa `Trà xanh, 100 g` tiếp theo là số lượng `2` thành `"Trà xanh, 100 g","2"`. Dấu nháy kép bên trong giá trị được lặp đôi. Ngắt dòng từ `<br>` vẫn nằm trong trường có dấu nháy. Dùng [trình chỉnh sửa CSV](/vi/tools/csv-editor/) để xem hoặc sửa từng giá trị.

Ô gộp giữ văn bản ở vị trí trên cùng bên trái. Các vị trí khác do `rowspan` hoặc `colspan` chiếm sẽ trống. Hàng ngắn được bổ sung trường trống. Bảng lồng nhau được liệt kê riêng và văn bản của chúng không nằm trong bảng cha.

## Nội dung nào được xuất?

Công cụ đọc cấu trúc HTML trên thiết bị, không chạy tập lệnh, tải ảnh hay áp dụng CSS. Các phần tử có thuộc tính `hidden` được bỏ qua. Liên kết đóng góp phần văn bản. Màu sắc, công thức và điều khiển tương tác không được tái tạo.

Các giá trị trông như công thức bảng tính được thêm dấu nháy đơn ở đầu. Hãy kiểm tra dữ liệu không đáng tin trước khi mở và nhập mã định danh dưới dạng văn bản để giữ số không ở đầu. Để chuyển đổi ngược, dùng [công cụ CSV sang bảng HTML](/vi/tools/csv-to-html-table-converter/).
