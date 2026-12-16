## Cách trộn hai màu

Chọn hai màu hoặc dán mã HEX của từng màu. Cả `#09F` và `0099FF` đều cho cùng một màu xanh lam. Kéo thanh trượt để chỉnh tỷ lệ màu thứ hai hoặc chọn một ô màu để thử tỷ lệ có sẵn. Ở mức 0%, bạn sẽ thấy màu thứ nhất. Ở mức 100%, bạn sẽ thấy màu thứ hai.

Để nền nút sáng hơn, hãy trộn màu thương hiệu với màu trắng. Nếu muốn có sắc độ tối hơn, hãy thử trộn với màu đen. Kiểm tra độ tương phản giữa chữ và nền trước khi sử dụng.

## Vì sao cách trộn làm thay đổi kết quả?

**sRGB** lấy trung bình có trọng số của các giá trị đã mã hóa cho từng kênh đỏ, lục và lam. Khi trộn `#FF0000` với `#0000FF`, mỗi màu chiếm 50%, kết quả sau khi làm tròn là `#800080`. Đây là cách thuận tiện để tìm giá trị nằm giữa hai mã RGB.

**sRGB tuyến tính** chuyển giá trị từng kênh thành cường độ ánh sáng trước khi trộn rồi chuyển ngược lại. Khi trộn đen và trắng với tỷ lệ bằng nhau, sRGB tuyến tính cho `#BCBCBC` còn sRGB cho `#808080`. Sự khác biệt dễ nhận thấy nhất khi hai màu ban đầu rất khác nhau.

## Nên sao chép giá trị nào?

HEX và RGB cùng biểu thị một màu đồng nhất với giá trị mỗi kênh được làm tròn về 8 bit. Hãy sao chép biểu thức CSS nếu muốn thay đổi cách trộn hoặc tỷ lệ sau này. Ví dụ, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` trộn ba phần đỏ với một phần xanh lam. CSS có thể giữ lại phần thập phân của từng kênh cho đến khi trình duyệt hiển thị màu.

Công cụ này dùng để trộn các màu hoàn toàn không trong suốt trên màn hình. Màu vẽ thực tế còn phụ thuộc vào sắc tố và ánh sáng nên có thể trông khác trên giấy dù được trộn theo cùng tỷ lệ.
