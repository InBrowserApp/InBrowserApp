## Cách cộng decibel

Hai quạt độc lập, mỗi quạt tạo 60 dB tại bàn, kết hợp cho khoảng 63,01 dB. Mười quạt cho 70 dB. Decibel dùng thang logarit nên gấp đôi năng lượng âm tăng khoảng 3 dB; điều đó không có nghĩa âm thanh nghe to gấp đôi.

Nhập mức của từng nguồn riêng lẻ tại cùng vị trí nghe và thêm hàng nếu cần. Công cụ chuyển từng mức thành tỷ số tuyến tính, cộng lại rồi đổi về decibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Nguồn nhỏ hơn có thể ảnh hưởng rất ít. Kết hợp 70 dB và 60 dB được khoảng 70,41 dB, chỉ cao hơn nguồn lớn 0,41 dB.

## Cách trừ tiếng ồn nền

Đo tổng khi thiết bị chạy, sau đó tắt và đo nền mà không di chuyển máy. Với tổng 65 dB và nền 60 dB, chênh lệch là 5 dB nhưng riêng thiết bị đóng góp khoảng 63,35 dB.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Tổng phải lớn hơn nền. Chênh lệch dưới 3 dB khiến ước tính nhạy với sai số đo. Hãy đo lại khi phòng yên tĩnh hơn.

## Có thể kết hợp những số đo nào?

Dùng các nguồn độc lập đồng thời, cùng mức tham chiếu, trọng số tần số và thời gian lấy trung bình. Ví dụ giữ tất cả số đo ở dB(A) và diễn giải kết quả theo dB(A). Không trộn số đo trọng số A và C.

Các tín hiệu khóa pha có thể tăng cường hoặc triệt tiêu nhau. Các phép đo ở những khoảng thời gian liên tiếp cần lấy trung bình theo thời gian để tính phơi nhiễm. Với phép đo phòng, xem [máy tính thời gian vang](/vi/tools/reverberation-time-calculator/) và [máy tính chế độ phòng](/vi/tools/room-mode-calculator/).
