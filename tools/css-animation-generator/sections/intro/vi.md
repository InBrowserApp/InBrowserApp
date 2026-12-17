## Tạo hoạt ảnh CSS với hai khung hình chính

Chọn một mẫu rồi chỉnh riêng trạng thái bắt đầu và kết thúc. Ví dụ, để một thẻ trượt lên và hiện dần, hãy đặt độ dịch dọc ban đầu là 40 px và độ đục là 0%. Ở khung hình cuối, đặt độ dịch dọc là 0 px và độ đục là 100%. Giá trị dương làm phần tử dịch sang phải theo chiều ngang hoặc xuống dưới theo chiều dọc. Tỷ lệ 100% giữ nguyên kích thước ban đầu.

Đặt thời lượng và chọn hàm điều tốc rồi nhấn Phát để xem trước. Bạn có thể tạm dừng để xem kỹ chuyển động hoặc phát lại từ đầu. Khi bạn chỉnh một giá trị, hoạt ảnh sẽ dừng để hiển thị khung hình chính đang chọn. Nhấn “Khôi phục mẫu” để trở về các giá trị ban đầu của mẫu đã chọn.

## Áp dụng hoạt ảnh cho một phần tử

Sao chép CSS vào biểu định kiểu và thêm lớp `animated` vào phần tử, chẳng hạn `<div class="animated">Hello</div>`. Quy tắc `@keyframes` xác định hai trạng thái. Thuộc tính viết tắt `animation` áp dụng hoạt ảnh cho lớp đó. Nếu dùng nhiều hoạt ảnh đã tạo trên cùng một trang, hãy đặt tên riêng cho từng lớp và từng quy tắc khung hình chính, rồi cập nhật tên được tham chiếu trong thuộc tính viết tắt.

Trong thời gian có hiệu lực, hoạt ảnh sẽ ghi đè phép biến đổi và độ đục hiện có của phần tử. Nếu phần tử đã dùng phép biến đổi để định vị trong bố cục, hãy bọc nó trong một phần tử khác và áp dụng hoạt ảnh cho phần tử bên ngoài. Ví dụ này giả định bố cục từ trái sang phải. Với bố cục từ phải sang trái, chiều xoay trong CSS có thể đảo ngược.

## Nhịp chuyển động, chế độ lặp và tùy chọn giảm chuyển động

Dùng `ease-out` khi phần tử xuất hiện hoặc `linear` để xoay với tốc độ không đổi. Chế độ phát một lần giữ nguyên trạng thái của khung hình chính cuối cùng. Chế độ lặp lại đưa phần tử ngay về điểm đầu sau mỗi lượt. Chế độ luân phiên hai chiều đảo hướng sau mỗi lượt nên một vòng đi và về mất gấp đôi thời lượng đã chọn.

Bản xem trước chỉ chạy khi bạn nhấn Phát. Hoạt ảnh của lớp CSS đã sao chép chỉ tự chạy khi thỏa mãn điều kiện `prefers-reduced-motion: no-preference`. Hãy đảm bảo phần tử vẫn dùng được khi không có hoạt ảnh và cho phép người dùng tạm dừng các chuyển động liên tục trên trang.

Hãy thử [Công cụ tạo CSS transform](/vi/tools/css-transform-generator/) để xem ảnh hưởng của gốc biến đổi hoặc dùng [Công cụ tạo CSS cubic-bezier](/vi/tools/css-cubic-bezier-generator/) để thiết kế hàm điều tốc riêng cho biểu định kiểu.
