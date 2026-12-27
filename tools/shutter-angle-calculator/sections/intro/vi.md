## Chuyển đổi góc và tốc độ màn trập

Chọn tốc độ khung hình mà máy quay ghi lại. Nhập góc màn trập để tính thời gian phơi sáng, hoặc chọn tốc độ màn trập và nhập phân số như `1/50` để tính góc. Bảng so sánh cho biết cách giữ nguyên góc khi thay đổi tốc độ khung hình. Nếu máy không có đúng tốc độ đó, hãy chọn mức gần nhất và kiểm tra góc thực tế.

Màn trập xoay của máy quay phim cho mỗi khung hình phơi sáng qua một khe mở được đo bằng độ. Máy quay kỹ thuật số dùng cùng quy ước để biểu thị phần thời gian thu sáng trong mỗi khoảng khung hình.

- Thời gian phơi sáng tính bằng giây = góc màn trập ÷ (360 × số khung hình mỗi giây).
- Góc màn trập = thời gian phơi sáng tính bằng giây × số khung hình mỗi giây × 360.

Ở 24 fps, `1/50` giây cho góc 172,8°. Ở 25 fps, cùng tốc độ đó cho góc 180°. Góc 360° bao phủ toàn bộ khoảng khung hình và là giới hạn trên của phép tính này. Cách đọc cảm biến của máy có thể giới hạn thời gian phơi sáng dài nhất.

## Quy tắc màn trập 180° có nghĩa là gì?

Ở 180°, màn trập mở trong nửa khoảng thời gian của mỗi khung hình. Ở 24 fps, thời gian đó là `1/48` giây, khoảng 20,83 ms. Ở 60 fps, thời gian là `1/120` giây. Nếu quay ở 120 fps và phát ở 24 fps để tạo chuyển động chậm, hãy dùng **120 fps** trong công cụ. Khi đó màn trập 180° cần `1/240` giây.

Góc nhỏ hơn làm giảm nhòe chuyển động và lượng ánh sáng đi vào. Ở cùng tốc độ khung hình, góc lớn hơn tạo nhiều nhòe hơn. Quy tắc 180° là điểm khởi đầu. Hãy thử dưới ánh sáng thực tế vì điều chỉnh độ sáng LED và đèn dùng điện lưới có thể gây nhấp nháy ngay cả ở 180°.

## Tốc độ khung hình phân số

Các mức 23,976, 29,97 và 59,94 fps lần lượt dùng `24000/1001`, `30000/1001` và `60000/1001` fps. Tốc độ khung hình tùy chỉnh dùng đúng số bạn nhập. Ví dụ, 180° ở mức 23,976 cho khoảng `1/47.952` giây.

Dùng [công cụ tính mã thời gian SMPTE](/vi/tools/timecode-calculator/) để chuyển số khung hình thành vị trí trên dòng thời gian. Nếu hình quá sáng ở tốc độ màn trập đã chọn, [công cụ tính kính lọc ND](/vi/tools/nd-filter-calculator/) cho biết lượng ánh sáng đi qua kính lọc.
