## Cách tính tỷ suất sinh lời theo trọng số thời gian

Tỷ suất sinh lời theo trọng số thời gian (TWR hoặc TWRR) đo hiệu quả của danh mục khi có các khoản nộp và rút tiền. Chia thời gian đầu tư thành các kỳ tại mỗi thời điểm có dòng tiền bên ngoài vào hoặc ra khỏi danh mục. Lấy giá trị ngay trước khi nộp hoặc rút tiền chia cho giá trị đầu kỳ để tính hệ số tăng trưởng của kỳ đó. Nhân tất cả các hệ số với nhau rồi trừ 1. Cách này gọi là phương pháp liên kết hình học.

Nhập riêng số dư ban đầu. Dán hai cột dữ liệu theo thứ tự thời gian, không kèm tiêu đề cột hay dấu phân cách hàng nghìn. Cột đầu là giá trị danh mục ngay trước khi tiền vào hoặc ra. Cột thứ hai là số tiền nộp hoặc rút. Khoản nộp ghi số dương và làm tăng giá trị đầu kỳ tiếp theo. Khoản rút ghi số âm và làm giảm giá trị đó. Nhập cả giá trị danh mục cuối kỳ, ghi dòng tiền là 0 nếu lúc đó không nộp hay rút tiền.

## Ví dụ có cả nộp và rút tiền

Bắt đầu với số dư 1.000 và nhập các dòng sau, dùng cùng một loại tiền tệ.

```text
1100 900
1900 -400
1650 0
```

- Danh mục tăng lên 1.100, tỷ suất sinh lời là 10%. Nộp thêm 900 thì số dư là 2.000.
- Danh mục giảm xuống 1.900, tỷ suất sinh lời là −5%. Rút 400 thì còn 1.500.
- Giá trị cuối cùng là 1.650, tỷ suất sinh lời kỳ cuối là 10%.

Tỷ suất sinh lời lũy kế là `1,10 × 0,95 × 1,10 − 1 = 14,95%`. Số tiền nộp ròng là 500 nên tiền lãi đầu tư là `1650 − 1000 − (900 − 400) = 150`. Máy tính nhân các hệ số trước khi làm tròn kết quả.

## Nên so sánh tỷ suất sinh lời nào?

Khi so sánh TWR với chỉ số tham chiếu, hãy dùng cùng ngày bắt đầu và kết thúc, cùng cách hạch toán phí và cổ tức. Tái đầu tư cổ tức và mua bán trong tài khoản là các giao dịch nội bộ. Nếu một khoản phân phối được chuyển ra ngoài tài khoản, hãy tính cả khoản đó vào giá trị danh mục ngay trước khi chi trả rồi ghi nhận là tiền rút.

Kết quả phản ánh toàn bộ thời gian đầu tư và chưa quy đổi theo năm. Nếu chỉ có ngày và số tiền của các dòng tiền cùng giá trị cuối kỳ, hãy dùng [máy tính XIRR](/vi/tools/xirr-calculator/) để tính tỷ suất sinh lời theo trọng số dòng tiền quy đổi theo năm. Chỉ dựa vào sao kê tháng thì không thể tính chính xác TWR khi có dòng tiền giữa hai lần định giá. Nếu không có dòng tiền bên ngoài, hãy dùng [máy tính CAGR](/vi/tools/cagr-calculator/) để tính tốc độ tăng trưởng kép hằng năm từ hai giá trị.
