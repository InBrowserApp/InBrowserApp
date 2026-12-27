## Làm sao chuyển 4–20 mA thành giá trị quá trình?

Nhập các giá trị được cài tại 4 mA và 20 mA trên bộ truyền tuyến tính. Chọn đại lượng đã biết và nhập số đọc. Hai giá trị còn lại cập nhật ngay. Đơn vị tùy chọn dùng để ghi nhãn số đọc và năm điểm hiệu chuẩn. Thay nhãn không chuyển đổi đơn vị.

Với bộ truyền nhiệt độ đặt −50 °C tại 4 mA và 150 °C tại 20 mA, dòng đo 12 mA nằm giữa dải đo. Nhiệt độ là 50 °C. Ở đây 4 mA biểu thị đầu dải dù nhiệt độ tại đó dưới không.

## Làm sao tìm dòng điện dự kiến?

Độ rộng dải dòng là 16 mA. Với `A` và `B` là giá trị tại 4 và 20 mA, phần dải đo là `f = (I − 4) / 16` với dòng tính bằng mA. Giá trị quá trình là `A + f × (B − A)`. Để tính ngược từ số đọc `x`, dùng `f = (x − A) / (B − A)` và `I = 4 + 16 × f`.

Trong ví dụ nhiệt độ, 100 °C bằng 75% dải đo nên dòng dự kiến là 16 mA. Dải giảm cũng được hỗ trợ. Với 10 bar tại 4 mA và 0 bar tại 20 mA, dòng 8 mA cho 7.5 bar.

## Kiểm tra bộ truyền hoặc đầu vào PLC

Sao chép bảng để so sánh số đọc dự kiến tại 4, 8, 12, 16 và 20 mA với màn hình hoặc PLC. Nếu đo điện áp qua điện trở đã biết, trước tiên dùng [định luật Ohm](/vi/tools/ohms-law-calculator/). Ví dụ 3 V qua 250 Ω cho 12 mA.

Các giá trị ngoài dải được ngoại suy. Thiết bị có thể giới hạn đầu ra hoặc báo lỗi nên hãy kiểm tra tài liệu trước khi diễn giải số đọc. Phép tính giả định tín hiệu tuyến tính. Với tín hiệu chênh áp còn cần lấy căn bậc hai, phần trăm dải áp suất không phải phần trăm lưu lượng. Với dải tín hiệu tuyến tính khác, dùng [nội suy tuyến tính](/vi/tools/linear-interpolation-calculator/).
