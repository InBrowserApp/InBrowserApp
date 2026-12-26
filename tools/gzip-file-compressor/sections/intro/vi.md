## Cách nén tệp thành .gz

Chọn tệp hoặc thả tệp vào khung nét đứt. Quá trình nén sẽ tự động bắt đầu. So sánh kích thước và tải kết quả xuống. Ví dụ, `access.log` trở thành `access.log.gz`. Tệp gốc không bị thay đổi.

Gzip là cách nén không mất dữ liệu. Khi giải nén, mọi byte đều được khôi phục, bao gồm ký tự kết thúc dòng và bảng mã văn bản gốc. Tên tệp tải xuống giữ nguyên phần mở rộng ban đầu, nhưng công cụ này không nhúng tên tệp nguồn vào phần đầu gzip. Để mở tệp `.gz`, hãy dùng [Trình xem tệp nén](/vi/tools/archive-viewer/) hoặc chạy `gunzip access.log.gz` trong terminal.

## Khi nào gzip tiết kiệm dung lượng?

Nhật ký, tệp CSV xuất ra, JSON và tài nguyên web thường chứa văn bản lặp lại. Gzip dùng DEFLATE để mã hóa hiệu quả các chuỗi lặp. Nếu tệp CSV 10 MB được nén còn 2 MB, bạn tiết kiệm 8 MB, tức 80%. Tệp rất nhỏ có thể lớn hơn vì gzip thêm phần đầu và phần cuối. Ảnh JPEG, video và tệp ZIP đã được nén nên thường chỉ giảm rất ít.

Tệp được xử lý trên thiết bị. Trình duyệt cần dung lượng cho kết quả nén, vì vậy tệp rất lớn có thể vượt quá tài nguyên sẵn có của thiết bị.

## Gzip, ZIP hay TAR.GZ?

Dùng gzip khi dịch vụ yêu cầu một tệp `.gz` duy nhất. Để chia sẻ nhiều tệp cùng tên và thư mục của chúng, hãy dùng [Trình tạo ZIP](/vi/tools/zip-creator/). Để tạo tệp `.tar.gz`, trước tiên hãy gộp các tệp vào một tệp lưu trữ TAR, rồi nén tệp `.tar` đó tại đây. Đổi tên tệp ZIP thành `.gz` không chuyển đổi định dạng.
