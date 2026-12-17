## Cách thay một màu trong ảnh

Mở ảnh tĩnh định dạng PNG, JPEG hoặc WebP. Chọn một điểm trên ảnh xem trước để lấy màu gốc hoặc nhập mã màu HEX gồm 6 ký tự. Chọn màu mới hoặc làm cho các điểm ảnh khớp màu trở nên trong suốt. Bạn có thể so sánh kết quả với ảnh gốc trước khi tải tệp PNG xuống. Ảnh chỉ được xử lý trong trình duyệt này.

Ví dụ, để đổi màu cam trên logo thành màu xanh dương, hãy nhập `#FF8800` vào ô màu cần thay và `#2563EB` vào ô màu mới. Khi dung sai bằng 0, chỉ những điểm ảnh có giá trị RGB trùng khớp hoàn toàn mới đổi màu. Mọi vùng có màu đó đều thay đổi, kể cả khi cách xa nhau.

## Dung sai ảnh hưởng thế nào đến kết quả?

Nếu vùng quanh đường viền trong ảnh JPEG có các sắc độ hơi khác nhau, hãy tăng dần dung sai. Thanh trượt đặt khoảng cách tối đa giữa hai màu trong không gian màu RGB để chúng được coi là khớp nhau. Khoảng cách này được tính theo phần trăm khoảng cách từ màu đen đến màu trắng. Ở mức 100%, tất cả điểm ảnh nhìn thấy được đều khớp. Vì các điểm ảnh này đều chuyển sang cùng một màu, dung sai quá cao có thể làm mất sắc độ đậm nhạt và chi tiết bề mặt.

## Làm trong suốt một vùng màu đồng nhất

Để xóa nền trắng, hãy chọn màu trắng rồi bật “Làm trong suốt”. Các chi tiết màu trắng trên chủ thể cũng sẽ biến mất. Nếu ảnh chụp có nền phức tạp, hãy thử công cụ [Xóa nền ảnh](/vi/tools/image-background-remover/).

Họa tiết ô bàn cờ biểu thị vùng trong suốt và không xuất hiện trong tệp PNG. Khi thay màu, mỗi điểm ảnh vẫn giữ nguyên độ đục ban đầu. Khi chọn “Làm trong suốt”, các điểm ảnh khớp màu sẽ trở nên hoàn toàn trong suốt. Ảnh tải xuống giữ nguyên kích thước tính bằng pixel của ảnh gốc và dùng 8 bit cho mỗi kênh màu.
