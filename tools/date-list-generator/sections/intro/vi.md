## Cách liệt kê mọi ngày giữa hai ngày

Chọn ngày bắt đầu và ngày kết thúc. Giữ khoảng cách **Ngày** là **1** để liệt kê từng ngày, hoặc chọn **Tuần** và nhập **2** để lặp lại hai tuần một lần từ ngày đầu. Ngày kết thúc chỉ xuất hiện nếu khớp với lịch lặp. Để chỉ liệt kê ngày trong tuần hoặc cuối tuần, hãy chọn các thứ tương ứng.

Ví dụ, từ thứ Sáu `2026-05-01` đến thứ Ba `2026-05-05`, lựa chọn **Thứ Hai đến thứ Sáu** cho kết quả ngày 1, 4 và 5 tháng 5. Các ngày nghỉ lễ vẫn được tính. Để đếm ngày làm việc và loại trừ các ngày nghỉ cụ thể, hãy dùng [công cụ tính ngày làm việc](../business-days-calculator/).

## Điều gì xảy ra với ngày 29, 30 hoặc 31?

Lịch lặp hằng tháng giữ ngày ban đầu trong tháng. Danh sách bắt đầu từ `2024-01-31` sẽ tiếp tục với `2024-02-29`, `2024-03-31` và `2024-04-30`. Nếu bắt đầu từ ngày 30 tháng 4, ngày tiếp theo là 30 tháng 5, dù ngày 30 tháng 4 là ngày cuối tháng. Với quy tắc lịch phức tạp hơn, hãy thử [công cụ kiểm tra RRULE](../rrule-tester/).

## Dán ngày vào Excel hoặc Google Trang tính

Định dạng mặc định `YYYY-MM-DD` giữ thứ tự năm, tháng, ngày khi sắp xếp dưới dạng văn bản. Ngày `03/04/2026` có thể là ngày 4 tháng 3 hoặc ngày 3 tháng 4 tùy cài đặt vùng. Hãy định dạng cột đích là văn bản trước khi dán để giữ nguyên cách hiển thị.

Thêm cột thứ để đặt tên thứ sau một ký tự tab. Sao chép danh sách hoặc tải tệp văn bản UTF-8 với mỗi ngày trên một dòng. Danh sách chứa tối đa 10.000 ngày. Ngày tuân theo năm nhuận của lịch Gregory và không thay đổi theo giờ mùa hè.
