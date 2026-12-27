## Khớp độ nhạy chuột giữa các trò chơi

Chọn trò chơi bạn đang chơi, rồi nhập độ nhạy và DPI chuột. Để trống DPI mới nếu muốn giữ thiết lập chuột hiện tại. Kết quả hiển thị độ nhạy của từng trò chơi tại DPI đã chọn. Giá trị được sao chép dùng dấu chấm thập phân, kể cả khi trình duyệt hiển thị dấu phẩy.

Ví dụ, ở 800 DPI, độ nhạy `0.33` trong VALORANT tương ứng với `1.05` trong Counter-Strike 2 (CS2) và `3.5` trong Overwatch 2. Cả ba đều cần di chuột khoảng 49.48 cm để xoay một vòng. Khi chuyển sang 1600 DPI, thiết lập CS2 giảm một nửa còn `0.525`.

## Cách đo cm/360°

Trong khu vực luyện tập, ngắm vào một mốc cố định mà không phóng đại. Đánh dấu vị trí chuột, di ngang cho đến khi xoay hết một vòng và hướng lại vào cùng điểm đó, rồi đo quãng đường bằng centimet. Chọn khoảng cách đo được và nhập khoảng cách cùng DPI bạn định dùng. Cách này cũng hữu ích khi trò chơi ban đầu không có trong danh sách.

## Vì sao cùng eDPI vẫn có thể cho cảm giác khác nhau

Yaw là góc xoay ngang tính bằng độ trên mỗi count của chuột ở độ nhạy 1. Các giá trị mặc định ở đây là `0.07` cho VALORANT, `0.0066` cho Overwatch 2 và `0.022` cho CS2, Apex Legends và Team Fortress 2 (TF2). Một inch bằng 2.54 cm nên công thức là `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. [Công cụ tính eDPI](../edpi-calculator/) so sánh các thiết lập trong cùng một trò chơi khi yaw không đổi.

Các giá trị ước tính giả định đầu vào tuyến tính và thang xoay ngang mặc định. Tăng tốc chuột, yaw tùy chỉnh và ngắm qua ống ngắm có thể thay đổi kết quả. [Trường nhìn](../gaming-fov-calculator/) khác nhau cũng làm tốc độ chuyển động của khung cảnh trông khác đi. Nếu trò chơi làm tròn hoặc giới hạn thiết lập, hãy dùng giá trị gần nhất có thể và kiểm tra một vòng xoay khi luyện tập.
