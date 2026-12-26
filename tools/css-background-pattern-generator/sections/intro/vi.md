## Cách tạo nền CSS lặp lại

Chọn họa tiết và điều chỉnh khoảng cách. Với họa tiết chấm, hãy thay đổi đường kính. Với lưới hoặc sọc, hãy thay đổi độ rộng đường. Dùng ô chọn màu hoặc dán mã màu hex. Sao chép CSS và đặt khai báo vào một quy tắc như `.card { … }`.

Ví dụ, chọn Lưới, đặt khoảng cách là 24 px và độ rộng đường là 1 px. Kết quả giống giấy kẻ ô với các đường cách nhau 24 pixel CSS theo cả hai hướng. Tăng gấp đôi khoảng cách lên 48 px vẫn giữ nguyên độ mảnh của đường.

## Họa tiết lặp lại như thế nào?

Gradient xuyên tâm tạo ra một chấm. Các chấm xen kẽ dùng hai lớp lệch nhau. Hai gradient tuyến tính vuông góc tạo thành lưới. Sọc lặp theo trục gradient, vì vậy thay đổi góc cũng làm đổi hướng sọc. Bàn cờ dùng gradient hình nón với bốn góc phần tư. Ô vuông 16 px cần một ô lặp 32 × 32 px để lặp cả hai màu.

Trình duyệt vẽ các họa tiết này mà không cần tải ảnh. Thuộc tính viết tắt `background` thay thế các thiết lập nền trước đó trên cùng phần tử. Để tạo chuyển màu liên tục, hãy thử [trình tạo gradient CSS](../css-gradient-generator/).

## Có thể đặt họa tiết lên ảnh không?

Chọn nền trong suốt để giữ các khoảng trống trong suốt. Bản xem trước hiển thị họa tiết trên nền sáng và tối. CSS chỉ chứa họa tiết. Để giữ ảnh hiện có, hãy đặt họa tiết trên một phần tử phủ riêng phía trên ảnh.

Dùng [công cụ chọn màu](../color-picker/) để khớp với màu thương hiệu. Với chữ trên họa tiết, hãy [kiểm tra độ tương phản](../color-contrast-checker/) với cả hai màu. Một vùng màu đặc phía sau chữ có thể giúp ích khi một màu quá gần với màu chữ.
