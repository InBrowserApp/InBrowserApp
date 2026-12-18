## Tính tỷ suất hoàn vốn nội bộ

Nhập vốn đầu tư ban đầu dưới dạng số dương. Máy tính coi đây là dòng tiền ra tại thời điểm 0. Dán các dòng tiền ròng tiếp theo theo thứ tự, mỗi dòng một số tiền, dùng cùng loại tiền tệ. Dùng dấu âm cho khoản chi thêm và nhập `0` cho kỳ không có thanh toán. Xóa số 0 sẽ chuyển các khoản sau sang sớm hơn và làm thay đổi tỷ suất.

Mỗi dòng đại diện cho cuối một kỳ có độ dài bằng nhau. Thanh toán hàng năm cho IRR năm; thanh toán hàng tháng cho IRR tháng. Để quy đổi tỷ suất tháng sang năm, dùng `(1 + r)^12 − 1`, trong đó r là tỷ suất tháng dạng thập phân. Với ngày không đều, dùng hàm XIRR của bảng tính.

## Công thức IRR và ví dụ

IRR là tỷ lệ chiết khấu làm giá trị hiện tại ròng bằng không. Đầu tư 1.000 rồi thu lần lượt 300, 400 và 528 hàng năm cho IRR năm là **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Tổng thu là 1.228, cho lợi nhuận chưa chiết khấu là 228. Trong Excel, nhập `-1000`, `300`, `400` và `528` vào các ô A1 đến A4 rồi dùng `=IRR(A1:A4)`. Kết quả có thể âm. Đầu tư 1.000 và chỉ nhận 900 sau một năm cho −10%.

## Khi nào IRR là duy nhất?

Máy tính này bỏ qua số không và chấp nhận một lần đổi dấu từ dòng tiền ra sang dòng tiền vào. Đổi dấu thêm có thể tạo nhiều IRR. Ví dụ, dòng tiền `-100, 230, -132` có hai tỷ suất 10% và 20%. Dùng [máy tính giá trị hiện tại ròng](/vi/tools/npv-calculator/) để so sánh dự án tại tỷ lệ chiết khấu đã chọn, đặc biệt khi quy mô khác nhau.

Nếu chỉ có giá trị đầu và cuối, không có thanh toán trung gian, hãy thử [máy tính tốc độ tăng trưởng kép hàng năm](/vi/tools/cagr-calculator/).
