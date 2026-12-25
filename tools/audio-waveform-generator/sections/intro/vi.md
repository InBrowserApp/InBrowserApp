## Cách tạo ảnh dạng sóng từ bản ghi âm

Chọn bản ghi âm hoặc thử tiếng chuông mẫu. Chọn **Liền khối** để thấy đường bao chi tiết hoặc **Dạng thanh** để hình dễ nhìn khi thu nhỏ. Đặt kích thước ảnh và màu sóng. Giữ nền trong suốt để đặt sóng lên ảnh chụp, hoặc tắt tùy chọn này để chọn màu nền.

Ví dụ, dùng [Trình ghi âm](/tools/audio-recorder/) để ghi một lời chúc ngắn. Dùng công cụ [Cắt và ghép âm thanh](/tools/audio-trimmer-merger/) để bỏ những khoảng lặng dài ở đầu và cuối, giúp dạng sóng của lời chúc trải hết chiều ngang ảnh. Xuất PNG khổ ngang cho trang trình chiếu hoặc SVG có thể phóng to để in thiệp.

## Dạng sóng cho biết điều gì?

Thời gian chạy từ trái sang phải. Trong mỗi khoảng thời gian, công cụ lấy giá trị tuyệt đối lớn nhất trong các mẫu của tất cả các kênh âm thanh. Đỉnh cao nhất quyết định tỷ lệ của toàn bộ ảnh. Dạng sóng được vẽ đối xứng qua đường giữa nên hai nửa trên và dưới thể hiện cùng các đỉnh. Bản ghi có âm lượng nhỏ vẫn có thể cho dạng sóng cao bằng bản ghi có âm lượng lớn.

Tiếng chuông mẫu tạo ra ba nhóm đỉnh có độ cao giảm dần. Một tiếng tách ngắn cũng có thể tạo đỉnh cao. Để xem bản ghi có những tần số nào, hãy dùng [Phổ đồ âm thanh](/tools/audio-spectrogram/).

## Nên chọn PNG hay SVG?

PNG có kích thước pixel cố định và dùng được trong hầu hết các trình chỉnh sửa ảnh. SVG vẫn sắc nét khi phóng to. Họa tiết ô bàn cờ chỉ dùng để đánh dấu phần trong suốt trong bản xem trước. Cả hai tệp đều là ảnh tĩnh và không chứa âm thanh để phát.

Mọi thao tác xử lý đều diễn ra trong trình duyệt. Hãy dùng tệp mono hoặc stereo dài tối đa 5 phút và có dung lượng không quá 64 MiB. Các định dạng được hỗ trợ tùy thuộc vào trình duyệt. Nếu không mở được bản ghi, hãy thử chuyển sang WAV bằng [Trình chuyển đổi âm thanh](/tools/audio-converter/).
