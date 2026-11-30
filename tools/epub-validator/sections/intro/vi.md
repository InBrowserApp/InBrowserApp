## Kiểm tra EPUB trước khi chia sẻ hoặc xuất bản

Chọn hoặc kéo thả tệp `.epub` để kiểm tra cấu trúc và nội dung ngay trong trình duyệt. Công cụ hỗ trợ EPUB 2 và EPUB 3, đồng thời kiểm tra cấu trúc gói ZIP, siêu dữ liệu của gói, thứ tự đọc, thông tin điều hướng và các tham chiếu đến tài nguyên như hình ảnh. Bạn có thể kiểm tra bản thảo chưa xuất bản mà không cần tải sách lên.

## Cách đọc báo cáo kiểm tra

Xử lý lỗi nghiêm trọng trước, tiếp đến là các lỗi khác, rồi xem lại cảnh báo. Mỗi mục có mã và mô tả, kèm tên tệp, dòng và cột khi xác định được vị trí. Chi tiết chẩn đoán được cung cấp bằng tiếng Anh. Chẳng hạn, nếu báo cáo chỉ đến một tham chiếu hình ảnh trong `chapter.xhtml`, hãy mở chương đó để kiểm tra đường dẫn đến tệp ảnh.

Tải báo cáo JSON đầy đủ xuống để gửi cho biên tập viên hoặc lưu lại kết quả. Sau khi sửa bằng trình chỉnh sửa sách điện tử, chọn **Kiểm tra EPUB khác** để kiểm tra bản đã sửa.

## Chuẩn bị EPUB để phát hành

Báo cáo trên trình duyệt không ghi nhận lỗi hay cảnh báo là kết quả kiểm tra bước đầu. Công cụ này sử dụng EPUBCheck-TS chạy ngay trong trình duyệt. Khi cần kiểm tra chính thức xem tệp có tuân thủ tiêu chuẩn EPUB hay không, hãy xem yêu cầu của nhà phân phối và chạy [EPUBCheck chính thức của W3C](https://www.w3.org/publishing/epubcheck/).

Công cụ kiểm tra định dạng EPUB. Đánh giá khả năng tiếp cận riêng và mở sách để xem bố cục và thứ tự đọc bằng [Trình đọc EPUB](/{guide.stem}/tools/epub-reader/).
