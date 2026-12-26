## Xuất siêu dữ liệu ảnh sang bảng tính

Chọn nhiều ảnh gốc hoặc thả cùng lúc. Kiểm tra bảng, quyết định có đưa tọa độ GPS vào hay không rồi tải CSV UTF-8. Mỗi tệp có một dòng theo thứ tự chọn, kể cả khi các tệp trùng tên. Trong Excel hoặc bảng tính khác, lọc theo mẫu máy ảnh hoặc sắp xếp theo ngày chụp để quản lý ảnh.

## Đọc cài đặt máy ảnh trong CSV

Ngày chụp lấy từ thẻ EXIF `DateTimeOriginal`. Giờ trên máy ảnh `2025:04:12 16:30:00` được ghi thành `2025-04-12 16:30:00` mà không đổi múi giờ. Ngày sửa đổi tệp không bao giờ được dùng thay thế.

Thời gian phơi sáng tính bằng giây nên tốc độ màn trập 1/250 giây thành `0.004`. Ảnh chụp ở f/2.8 bằng ống kính 50 mm có số f là `2.8` và tiêu cự là `50`. Hãng máy ảnh, mẫu máy, ống kính, ISO và kích thước tệp tính bằng byte nằm ở các cột riêng.

## Vì sao một số ô trống?

Ảnh đọc được vẫn có thể thiếu một phần hoặc toàn bộ thẻ đã chọn. Ảnh chụp màn hình và ứng dụng nhắn tin thường bỏ dữ liệu EXIF. Tệp không đọc được có thể bị hỏng hoặc có định dạng không hỗ trợ. Cả hai vẫn nằm trong CSV để bạn đối chiếu với tệp gốc. Dùng [trình xem EXIF](../exif-viewer/) để xem chi tiết một tệp.

Tọa độ được loại trừ theo mặc định. Chỉ bật nếu bạn muốn chia sẻ vị trí đã ghi. CSV dùng độ thập phân, với giá trị âm cho vĩ độ nam và kinh độ tây. Hãy kiểm tra cả tên tệp và giờ chụp trước khi chia sẻ. Để xóa siêu dữ liệu khỏi ảnh, dùng [công cụ xóa siêu dữ liệu ảnh](../image-metadata-cleaner/).
