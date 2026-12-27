## Cách chuyển một cột ngày sang YYYY-MM-DD

Sao chép một cột ngày từ bảng tính, không gồm tiêu đề. Dán vào đây, chọn thứ tự đầu vào rồi chọn `YYYY-MM-DD` cho ngày ISO 8601. Ví dụ, khi ngày đứng trước, `9/2/2024` thành `2024-02-09`. Các hàng trống được giữ nguyên để bạn có thể dán kết quả bên cạnh cột gốc.

Để giữ chính xác định dạng và các số 0 ở đầu, đặt ô đích thành văn bản thuần trước khi dán. Bạn cũng có thể tải ngày dưới dạng tệp TXT. Việc chuyển đổi diễn ra trong trình duyệt.

## 03/04/2026 là tháng 3 hay tháng 4?

Theo `DD/MM/YYYY`, ngày đó là 3 tháng 4. Theo `MM/DD/YYYY`, đó là 4 tháng 3. Chế độ tự động kiểm tra từng hàng và yêu cầu chọn thứ tự khi cả hai cách đọc đều có thể. Chỉ dấu gạch chéo không cho biết người gửi dùng quy ước nào.

Với tám chữ số không có dấu phân cách, hãy chọn rõ thứ tự. Ví dụ, `20240229` theo thứ tự năm trước là ngày 29 tháng 2 năm 2024. Ngày tương ứng trong năm 2023 không hợp lệ. Năm theo lịch Gregory chạy từ `0001` đến `9999`. Công cụ thay đổi cách viết mà không dịch ngày giữa các múi giờ.

## Có thể dán những ngày nào?

Dùng ngày bằng số không kèm giờ. Với giá trị như `45292`, dùng [công cụ chuyển đổi ngày Excel](../excel-date-converter/). Với số giây hoặc mili giây kể từ năm 1970, dùng [công cụ chuyển đổi dấu thời gian Unix](../unix-timestamp-converter/). Để tạo một khoảng ngày mới, hãy thử [công cụ tạo danh sách ngày](../date-list-generator/).
