## Tại sao ngày trong Excel lại thành số?

Excel lưu ngày dưới dạng số ngày. Khi xuất CSV hoặc định dạng ô là số, bạn có thể thấy giá trị này. Dán một cột vào đây để chuyển số thành ngày và ngày thành số sê-ri, rồi sao chép kết quả trở lại trang tính. Các dòng trống được giữ lại để dữ liệu thẳng hàng và dữ liệu vẫn nằm trong trình duyệt.

Trong hệ thống **1900**, `40729` là `2011-07-05`. Phần thập phân là thời gian trong ngày, vì vậy `40729,5` là `2011-07-05 12:00:00`. Chiều ngược lại, `2011-07-05 06:00` cho kết quả `40729,25`. Thời gian được làm tròn đến giây gần nhất, không điều chỉnh múi giờ.

## Nên chọn hệ thống ngày nào?

Hầu hết sổ làm việc dùng hệ thống **1900**, trong đó `1` là `1900-01-01`. Một số sổ làm việc Mac cũ dùng hệ thống **1904**, trong đó `0` là `1904-01-01`. Số sê-ri của cùng một ngày chênh nhau **1.462 ngày**. Ví dụ, `2011-07-05` là `39267` trong hệ thống 1904. Nếu ngày lệch khoảng bốn năm, hãy kiểm tra cài đặt sổ làm việc trước khi sửa dữ liệu.

Để tương thích với phần mềm bảng tính đời đầu, Excel tính một ngày nhuận không có thật trong năm 1900. Số sê-ri `59` là 1900-02-28 và `61` là 1900-03-01. Công cụ này báo lỗi ngày `60` thay vì trả về ngày sai.

## Cách dán ngày trở lại Excel

Dùng thứ tự năm-tháng-ngày để tránh nhầm lẫn. Nhập số không có dấu phân cách hàng nghìn; phần thập phân có thể dùng dấu chấm hoặc dấu phân cách theo ngôn ngữ hiện tại. Định dạng ô đích là **Ngày** hoặc **Giờ** để hiển thị số sê-ri dưới dạng ngày hoặc giờ. Để giữ nguyên chuỗi ngày đã chuyển đổi như hiển thị, hãy định dạng ô đích là **Văn bản** trước khi dán.

Để chuyển đổi số giây từ năm 1970, dùng [công cụ chuyển đổi dấu thời gian Unix](/tools/unix-timestamp-converter/). Để xem định dạng ô ban đầu, mở sổ làm việc trong [trình xem Excel](/tools/xlsx-viewer/).
