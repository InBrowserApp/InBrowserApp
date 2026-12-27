## Sắp xếp ảnh theo ngày chụp

Chọn ảnh JPEG, HEIC, PNG hoặc TIFF từ một hay nhiều máy ảnh. Chọn định dạng ngày, kiểm tra tên tệp được đề xuất và tải ZIP. Giải nén vào thư mục mới rồi sắp xếp theo tên tệp để xem ảnh theo thứ tự chụp. Các tệp gốc vẫn ở vị trí cũ.

Ví dụ ảnh `IMG_4081.JPG` chụp ngày 5 tháng 3 năm 2024 lúc 14:07:09 sẽ thành `2024-03-05_14-07-09.JPG`. Nếu giữ tên gốc, kết quả là `2024-03-05_14-07-09_IMG_4081.JPG`. Nếu nhiều ảnh trùng tên, công cụ thêm `_002`, `_003` và tiếp tục theo thứ tự chọn. Tên dài có thể được rút ngắn và ký tự không an toàn được thay thế để giải nén.

## Vì sao một số ảnh bị bỏ qua

Công cụ đọc thẻ EXIF `DateTimeOriginal` do máy ảnh ghi lại mà không chuyển đổi múi giờ. Hãy kiểm tra đồng hồ các máy ảnh khớp nhau trước khi gộp bộ sưu tập. Ngày sửa đổi tệp có thể thay đổi khi sao chép hoặc chỉnh sửa nên không được dùng thay thế.

Ảnh chụp màn hình, ảnh đã chỉnh sửa và ảnh từ ứng dụng nhắn tin thường thiếu thời gian chụp đầy đủ. Kiểm tra tệp bằng [trình xem EXIF](/vi/tools/exif-viewer/) hoặc dùng [công cụ đổi tên tệp hàng loạt](/vi/tools/batch-file-renamer/) để đánh số các tệp không có ngày.

ZIP chứa nội dung tệp gốc, bao gồm dữ liệu vị trí. Nếu muốn xóa thông tin đó trước khi chia sẻ, hãy dùng [công cụ xóa siêu dữ liệu ảnh](/vi/tools/image-metadata-cleaner/) trên các bản sao đã đổi tên.
