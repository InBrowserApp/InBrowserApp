## Cách chuyển số khung hình sang mã thời gian SMPTE

Chọn tốc độ khung hình và chế độ đếm của trình tự biên tập. Trong **Khung hình sang mã thời gian**, nhập số khung hình rồi sao chép kết quả vào nhật ký cảnh quay, bảng cue phụ đề hoặc điểm đánh dấu trên dòng thời gian. Dùng **Mã thời gian sang khung hình** để tìm khung hình tại một vị trí mã thời gian. Bạn có thể dán bốn phần mã có dấu phân cách hoặc nhập cả tám chữ số.

Máy tính bắt đầu đếm từ khung hình 0 tại đầu ngày của mã thời gian. Kết quả nằm trong một chu kỳ 24 giờ. Nếu dòng thời gian bắt đầu tại `01:00:00:00`, hãy dùng **Mã thời gian sang khung hình** cho cả điểm bắt đầu và điểm đích, rồi lấy số khung hình ở điểm đích trừ số ở điểm bắt đầu để tìm độ lệch trong trình tự. Ví dụ, ở 25 fps, `01:00:10:00` nằm sau `01:00:00:00` 250 khung hình.

## Drop-frame và non-drop-frame ở 29.97 fps

Mã thời gian SMPTE biểu thị một khung hình bằng giờ, phút, giây và khung hình. Non-drop-frame (NDF) đếm mọi số thứ tự và dùng dấu hai chấm trước phần khung hình (`HH:MM:SS:FF`). Ở 29.97 fps, hệ thống đánh số dùng cơ sở 30 khung hình mỗi giây, nên số hiển thị dần chậm hơn thời gian phát thực tế.

Drop-frame (DF) giữ số hiển thị gần với thời gian phát hơn. Ở 29.97 fps, hệ thống bỏ qua số `;00` và `;01` ở đầu mỗi phút, trừ các phút 00, 10, 20, 30, 40 và 50. Ở 59.94 fps, các số từ `;00` đến `;03` được bỏ qua tại cùng các mốc. Mọi khung hình video vẫn được giữ nguyên. Dấu chấm phẩy trước phần khung hình (`HH:MM:SS;FF`) cho biết kết quả là drop-frame. [Hướng dẫn mã thời gian của Apple](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) giải thích quy tắc đánh số.

## Ví dụ tính toán

| Số khung hình | Tốc độ và chế độ | Mã thời gian SMPTE |
| ------------: | ---------------- | ------------------ |
|         1,799 | 29.97 fps DF     | `00:00:59;29`      |
|         1,800 | 29.97 fps DF     | `00:01:00;02`      |
|         1,800 | 29.97 fps NDF    | `00:01:00:00`      |
|        17,982 | 29.97 fps DF     | `00:10:00;00`      |
|         1,500 | 25 fps           | `00:01:00:00`      |

Dùng tốc độ và chế độ đếm trong Premiere Pro, Final Cut Pro, DaVinci Resolve hoặc yêu cầu bàn giao. Ở 23.976 fps, mã thời gian dùng 24 số khung hình cho mỗi giây mã thời gian. Dấu thời gian phụ đề như `00:01:00.500` biểu thị thời gian đã trôi qua với mili giây, vì vậy hãy kiểm tra định dạng trước khi sao chép giá trị vào trình biên tập phụ đề.
