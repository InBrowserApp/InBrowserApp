## Cách so sánh hai tệp .env

Trong mỗi khung, hãy chọn một tệp trên thiết bị hoặc dán nội dung tệp. Dùng `.env.example` làm tệp A và tệp cần kiểm tra làm tệp B. Mục **Chỉ có trong A** liệt kê các biến còn thiếu trong B. Mục **Chỉ có trong B** liệt kê các khóa bổ sung mà bạn có thể muốn ghi vào tài liệu. Đổi chỗ hai tệp để đảo chiều so sánh.

Ví dụ, nếu A chứa `PORT=3000` và `LOG_LEVEL=info`, còn B chứa `PORT=8080` và `DEBUG=false`, báo cáo sẽ cho biết `LOG_LEVEL` chỉ có trong A, `DEBUG` chỉ có trong B và `PORT` có giá trị khác nhau. Biến có giá trị trống như `TOKEN=` vẫn được xem là đã định nghĩa.

## Những khác biệt nào ảnh hưởng đến kết quả?

Tên biến phân biệt chữ hoa và chữ thường. Thứ tự, chú thích và các cách dùng dấu nháy cho cùng một giá trị đều không ảnh hưởng đến kết quả. Bộ phân tích cú pháp chấp nhận tiền tố tùy chọn `export` và giá trị trải dài trên nhiều dòng trong cặp dấu nháy. Tên biến chỉ gồm chữ cái (A–Z, a–z), chữ số (0–9) và dấu gạch dưới, bắt đầu bằng chữ cái hoặc dấu gạch dưới. Nếu `#` là một phần của giá trị, hãy đặt giá trị trong cặp dấu nháy. Khi tên biến lặp lại, công cụ dùng giá trị được gán lần cuối. Hãy sửa các dòng không hợp lệ trong trình soạn thảo rồi tải lại tệp.

Công cụ so sánh các giá trị dưới dạng chuỗi nên `001` khác `1`. Các tham chiếu như `${HOST}` được giữ nguyên. Công cụ không chạy lệnh shell. Hãy kiểm tra cách trình nạp của bạn xử lý việc mở rộng biến và ký tự thoát. [Trình chuyển đổi .env](/vi/tools/env-converter/) dùng cùng bộ phân tích cú pháp để chuyển đổi sang JSON và YAML.

## Chia sẻ báo cáo cấu hình

Công cụ đọc cả hai đầu vào trong trình duyệt của bạn. Các giá trị được ẩn và không xuất hiện trong báo cáo đã sao chép. Chỉ riêng tên biến cũng có thể tiết lộ các dịch vụ nội bộ, vì vậy hãy kiểm tra báo cáo trước khi chia sẻ. Xóa cả hai đầu vào khi hoàn tất. Nếu cần xem cả chú thích và định dạng, hãy dùng công cụ [So sánh văn bản](/vi/tools/text-diff/) để kiểm tra từng dòng trong các tệp không chứa thông tin nhạy cảm.
