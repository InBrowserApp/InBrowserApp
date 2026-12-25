## Cách đóng dấu ngày lên ảnh

Chọn một hoặc nhiều ảnh tĩnh JPEG, PNG hoặc WebP. Bản xem trước dùng ngày chụp gốc của từng ảnh khi có. Chọn góc, cỡ và màu chữ, rồi quyết định có thêm giờ không. Chuyển giữa các ảnh để kiểm tra dấu không che khuôn mặt và chi tiết quan trọng.

Tải ảnh đang chọn hoặc cả lô dưới dạng ZIP. Ví dụ, với chuyến đi ba ngày, giữ ngày máy ảnh của từng ảnh và áp dụng cùng kiểu cho tất cả. Với ảnh quét từ một sự kiện, nhập một ngày và áp dụng cho cả lô.

## Ngày được lấy từ đâu?

Công cụ đọc trường EXIF `DateTimeOriginal`. Giá trị máy ảnh `2024:06:15 18:30:12` có thể hiện thành **2024-06-15 18:30**. Giờ vẫn theo đồng hồ máy ảnh dù trình duyệt ở múi giờ khác. Nếu đồng hồ máy ảnh sai, hãy sửa ngày hoặc giờ trước khi xuất.

Ứng dụng nhắn tin và ảnh chụp màn hình thường không có ngày chụp. Ngày sửa tệp có thể chỉ là ngày sao chép, nên công cụ để trống ngày bị thiếu. Dùng [trình xem EXIF](/vi/tools/exif-viewer/) để kiểm tra siêu dữ liệu gốc.

## Bản tải xuống thay đổi gì?

Dấu trở thành một phần pixel của ảnh; bản gốc không đổi. Bản sao giữ kích thước và hướng hiển thị. JPEG được mã hóa lại thành JPEG, có thể giảm nhẹ chất lượng. Đầu vào PNG và WebP tạo bản sao PNG giữ độ trong suốt. Siêu dữ liệu gốc không được sao chép. Để thêm tên, thông báo bản quyền hoặc logo, dùng [công cụ watermark ảnh](/vi/tools/image-watermark/).
