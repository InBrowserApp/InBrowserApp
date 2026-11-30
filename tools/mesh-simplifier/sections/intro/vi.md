## Giảm số tam giác trong lưới STL hoặc OBJ

Mở hoặc thả tệp `.stl` dạng ASCII hay nhị phân, hoặc tệp `.obj` có mặt đa giác. Đặt **Tỷ lệ tam giác giữ lại** rồi chọn **Đơn giản hóa lưới**. Mục tiêu 20% nghĩa là giữ lại khoảng một phần năm số tam giác. Nhờ giảm số tam giác, bạn có thể dễ dàng chia sẻ bản quét có nhiều mặt lưới hoặc nhập mô hình nhiều đa giác vào phần mềm cắt lớp hay trình chỉnh sửa.

Công cụ thu gọn các cạnh trong giới hạn sai lệch hình dạng và giữ đường biên của các bề mặt hở. Mục tiêu chỉ là giá trị định hướng. Các chi tiết mỏng, góc nhọn hoặc biên hở có thể cần nhiều tam giác hơn. So sánh số tam giác thực tế sau khi xử lý để biết đã giảm bao nhiêu.

## So sánh hình dạng trước khi tải xuống

Chuyển qua lại giữa **Lưới gốc** và **Lưới đã đơn giản hóa** để kiểm tra cùng một góc nhìn. Bật **Khung dây** để xem số tam giác đã giảm ở đâu. Xoay mô hình và kiểm tra những đặc điểm quan trọng đối với mục đích của bạn, chẳng hạn như lỗ nhỏ, cạnh và đường bao của chi tiết được quét.

Lưu kết quả dưới dạng STL hoặc OBJ theo hệ tọa độ của tệp gốc. Tệp OBJ đầu ra chỉ chứa hình học tam giác. Thông tin gán vật liệu, tọa độ UV và họa tiết được lược bỏ. Mô hình được xử lý trên thiết bị của bạn. Để kiểm tra lỗ hổng hoặc các vấn đề tô pô khác, hãy mở [Công cụ kiểm tra thể tích và tô pô lưới](/tools/mesh-inspector/).
