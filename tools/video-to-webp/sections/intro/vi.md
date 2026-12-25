## Cách chuyển MP4 thành WebP động

Chọn video hoặc thả vào trang. Kéo hai tay nắm để chọn clip hoặc nhập thời điểm bắt đầu và kết thúc theo giây. Đặt chiều rộng đầu ra và tốc độ khung hình, rồi chọn **Tạo WebP**. Xem trước vòng lặp và tải tệp `.webp`. Video được giữ trên thiết bị.

Ví dụ, chọn giây thứ 2 đến giây thứ 5 của bản ghi màn hình. Ở 10 khung hình mỗi giây, vòng lặp ba giây có 30 khung hình. Chiều rộng 480 pixel cho clip 16:9 chiều cao 270 pixel.

## Làm sao giảm kích thước tệp?

Trước tiên hãy rút ngắn clip. Giảm một nửa chiều rộng cũng giảm một nửa chiều cao, nên mỗi khung hình còn khoảng một phần tư số pixel. Tốc độ khung hình thấp phù hợp với bản giới thiệu giao diện đơn giản. Với chuyển động nhanh, thử 15 hoặc 20 khung hình mỗi giây và so sánh bản xem trước.

Công cụ lấy mẫu trực tiếp từ video và nén từng khung hình bằng WebP có mất dữ liệu. Tỷ lệ khung hình được giữ nguyên và ảnh lặp liên tục không có âm thanh. Với cảnh dài hoặc cần âm thanh, hãy giữ tệp video và dùng [công cụ cắt video](../video-trimmer/).

## Video nào dùng được?

Trình duyệt phải giải mã được video và mã hóa WebP từ canvas. MP4 và WebM là định dạng chứa nên khả năng hỗ trợ còn phụ thuộc codec. Nếu video không mở được, hãy thử cách mã hóa hoặc trình duyệt khác.

WebP động hỗ trợ nhiều màu hơn GIF mà không cần chuyển đổi qua bảng màu trung gian. Nếu ứng dụng yêu cầu GIF, dùng [chuyển video sang GIF](../video-to-gif/). Để bắt đầu từ từng ảnh, dùng [công cụ tạo WebP động](../animated-webp-maker/).
