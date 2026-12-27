## Chuyển Plus Code thành tọa độ GPS

Plus Code còn gọi là Open Location Code xác định một vùng hình chữ nhật. Mã có thể mô tả lối giao hàng hoặc điểm hẹn không có địa chỉ đường phố. Dán mã đầy đủ gồm dấu cộng để nhận tâm và hai góc. Tọa độ được giữ trong trình duyệt.

Ví dụ `8FVC2222+22` có tâm tại `47.0000625, 8.0000625`. Số đầu là vĩ độ và số thứ hai là kinh độ. Mọi điểm trong ô dùng cùng mã nên giải mã không khôi phục số đo GPS ban đầu.

## Cách dùng Plus Code ngắn

Địa chỉ địa phương có thể chỉ hiện `2222+22` kèm tên địa điểm. Chỉ nhập mã rồi cung cấp điểm gần đó như `47, 8` trong ví dụ. Công cụ khôi phục tiền tố thiếu bằng ô phù hợp gần nhất và không tìm tên địa điểm.

Cùng một mã ngắn có thể chỉ nhiều nơi. Điểm tham chiếu xa có thể cho kết quả sai. Kiểm tra tọa độ khôi phục và chia sẻ mã đầy đủ khi người nhận ở nơi khác.

## Chọn độ chính xác

Để tạo mã, nhập vĩ độ và kinh độ theo độ thập phân. Với độ, phút và giây, dùng [công cụ chuyển đổi tọa độ](/vi/tools/dms-coordinate-converter/) trước. Nếu dùng dấu phẩy thập phân, nhập `47,0000625; 8,0000625`.

Mặc định 10 ký tự không tính dấu cộng. Ô cao khoảng 14 mét và rộng tối đa 14 mét tại xích đạo. Ký tự thứ 11 chia ô thành năm hàng và bốn cột. Thêm chữ số không tăng độ chính xác của cảm biến GPS. [Đặc tả Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) quy định tối đa 15 ký tự có nghĩa. Với lưới khác, dùng [công cụ chuyển đổi Geohash](/vi/tools/geohash-encoder-decoder/).
