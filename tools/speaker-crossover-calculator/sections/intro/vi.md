## Cách tính mạch phân tần thụ động cho loa hai đường tiếng

Nhập tần số cắt theo hertz và trở kháng của từng củ loa theo ohm. Nếu có đường cong trở kháng, hãy lấy độ lớn của trở kháng gần tần số cắt làm giá trị gần đúng. Trở kháng danh định chỉ dùng để ước tính ban đầu. Điện trở một chiều đo bằng đồng hồ vạn năng có thể khác đáng kể.

Cả hai nhánh cùng nối vào một đầu ra của ampli. Hai vòng tròn bên trái mỗi sơ đồ là các cực đầu vào. Hình chữ nhật bên phải biểu diễn củ loa dưới dạng một điện trở. Loa trầm mắc nối tiếp với cuộn cảm (L) để giảm tần số cao. Loa treble mắc nối tiếp với tụ điện (C) để giảm tần số thấp. Với bộ lọc bậc 2, mỗi củ loa có thêm một linh kiện mắc song song.

## Nên chọn bộ lọc nào?

Bộ lọc bậc 1 suy giảm 6 dB mỗi octave. Cả hai bộ lọc bậc 2 đều suy giảm 12 dB mỗi octave. Đây là độ dốc ở sâu trong dải chắn, cách xa tần số cắt. Tại tần số cắt, mỗi nhánh của bộ lọc bậc 1 hoặc Butterworth bậc 2 giảm khoảng 3 dB. Mỗi nhánh của Linkwitz–Riley bậc 2 giảm khoảng 6 dB.

Ví dụ, ở tần số cắt 2.500 Hz với loa trầm 8 Ω và loa treble 6 Ω, bộ lọc Butterworth bậc 2 dùng **cuộn cảm 0,7203 mH nối tiếp và tụ điện 5,627 µF song song** với loa trầm. Loa treble dùng **tụ điện 7,503 µF nối tiếp và cuộn cảm 0,5402 mH song song**.

## Công thức và giới hạn thực tế

Gọi tần số góc là `ω = 2πf` và điện trở tải của từng nhánh là `R`. Với bộ lọc bậc 1, dùng `L = R/ω` cho loa trầm và `C = 1/(ωR)` cho loa treble. Với bộ lọc bậc 2, dùng `L = R/(ωQ)` và `C = Q/(ωR)` cho mỗi nhánh. Chọn `Q = 1/√2` cho Butterworth và `Q = 0.5` cho Linkwitz–Riley. Các công thức cho kết quả theo henry và farad.

Tại tần số cắt, hai đầu ra lý tưởng của bộ lọc bậc 2 lệch pha nhau 180°. Với Linkwitz–Riley bậc 2, khi tâm âm học của hai củ loa thẳng hàng, người ta thường đảo cực một củ loa. Cách đấu cực thực tế phụ thuộc vào đáp tuyến và vị trí của từng củ loa. Hãy kiểm tra tần số cắt tối thiểu và độ dốc khuyến nghị cho loa treble, thông số định mức của linh kiện và tải của ampli. Cần đo đáp tuyến của loa sau khi lắp ráp vì trở kháng, độ nhạy và điện trở cuộn dây đều ảnh hưởng đến kết quả.

Dùng [máy tính điện kháng](../reactance-calculator/) để kiểm tra linh kiện ở một tần số cụ thể và [công cụ tính SPL loa](../speaker-spl-calculator/) để ước tính mức áp suất âm tại vị trí nghe.
