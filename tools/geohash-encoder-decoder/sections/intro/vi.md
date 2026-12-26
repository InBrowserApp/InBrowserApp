## Chuyển tọa độ thành Geohash

Nhập vĩ độ trước, kinh độ sau, theo độ thập phân. Ví dụ, `42.6, -5.6` cho kết quả `ezs42` ở độ dài năm ký tự. Nếu dùng dấu phẩy thập phân, hãy nhập `42,6; -5,6`. Với tọa độ viết theo độ, phút và giây, trước tiên hãy dùng [công cụ chuyển đổi vĩ độ và kinh độ](/vi/tools/dms-coordinate-converter/).

Để giải mã Geohash, dán mã rồi sao chép tâm hoặc một trong hai góc. Các cặp tọa độ luôn theo thứ tự **vĩ độ, kinh độ**. GeoJSON dùng thứ tự ngược lại. Mọi phép chuyển đổi đều diễn ra trong trình duyệt mà không gửi tọa độ đến dịch vụ bản đồ.

## Tại sao điểm được giải mã lại khác?

Geohash xác định một ô lưới hình chữ nhật. Giải mã `ezs42` cho tâm `42.60498046875, -5.60302734375`. Mọi điểm trong ô có cùng mã, vì vậy không thể khôi phục điểm ban đầu chỉ từ mã. Góc tây nam và đông bắc xác định hộp giới hạn.

## Độ dài ảnh hưởng đến độ chính xác như thế nào?

Geohash luân phiên chia kinh độ và vĩ độ, bắt đầu từ kinh độ. Mỗi ký tự mã hóa năm lần phân chia và chia ô trước đó thành 32 ô nhỏ hơn. Rút ngắn mã tạo ra một ô cha lớn hơn. Kích thước hiển thị ước tính chiều rộng tại vĩ độ của tâm và chiều cao dọc theo kinh tuyến bằng mô hình Trái Đất hình cầu. Các ô hẹp hơn khi gần hai cực.

Các điểm gần nhau có thể nằm ở hai phía của ranh giới lưới và có tiền tố rất khác nhau. Để đo khoảng cách, hãy dùng tọa độ ban đầu với [công cụ tính khoảng cách GPS](/vi/tools/latitude-longitude-distance-calculator/).
