## Đổi tốc độ màn trập mà không làm ảnh tối đi

Bắt đầu với ảnh có độ sáng phù hợp. Ở f/8, 1/125 giây và ISO 100, người chạy có thể bị nhòe. Chọn tính ISO, giữ f/8 và đặt tốc độ màn trập mới là 1/500 giây. Thời gian phơi sáng ngắn hơn chỉ cho một phần tư lượng ánh sáng đi vào. Tăng ISO lên 400 giúp độ sáng tương tự nhưng nhiễu có thể rõ hơn.

Một cách khác là giữ ISO 100 và mở khẩu độ đến f/4. Mỗi giây có lượng ánh sáng vào gấp bốn lần và độ sâu trường ảnh giảm. Dùng [công cụ mô phỏng độ sâu trường ảnh](../depth-of-field-simulator/) để xem vùng nào còn sắc nét.

## Cách tính phơi sáng tương đương

Với cảnh không đổi, máy tính giữ `t × ISO / N²` không đổi. Trong đó `t` là thời gian màn trập tính bằng giây và `N` là số f. ISO thay đổi cách máy ảnh thể hiện ánh sáng đã thu, không làm tăng lượng ánh sáng đến cảm biến.

Giá trị phơi sáng tham chiếu quy về ISO 100 là `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Thay đổi một stop làm độ sáng tăng gấp đôi hoặc giảm một nửa.

## Vì sao cài đặt gần nhất khác với giá trị tính?

Vòng điều khiển máy ảnh dùng nhãn đã làm tròn như f/5.6. Máy tính dùng các số hiển thị rồi so sánh theo stop để chọn cài đặt phổ biến gần nhất. Chênh lệch dương nghĩa là ảnh sáng hơn, chênh lệch âm nghĩa là tối hơn. Máy ảnh và ống kính của bạn có thể có phạm vi hẹp hơn.

Giữ nguyên ánh sáng và bộ lọc. Khi phơi sáng lâu với kính lọc trung tính mới, dùng [máy tính kính lọc ND](../nd-filter-calculator/).
