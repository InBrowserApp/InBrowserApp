## Tìm số hạng thứ n và tổng

Nhập số hạng đầu `a₁`, công sai hoặc công bội, rồi chọn số số hạng. Đếm từ 1 nên số hạng thứ mười cách số hạng đầu **chín bước**. Tổng gồm cả số hạng đầu và cuối; phần xem trước hiển thị tối đa 12 số hạng.

## Cấp số cộng

Mỗi bước cộng cùng công sai `d`. Số hạng thứ n là `aₙ = a₁ + (n − 1)d`. Nhân trung bình của số hạng đầu và cuối với số số hạng được `Sₙ = n(a₁ + aₙ)/2`.

Ví dụ, một nhà hát có 3 ghế ở hàng đầu và mỗi hàng sau thêm 2 ghế. Hàng 10 có 21 ghế; 10 hàng đầu có tổng cộng 120 ghế. Công sai âm tạo dãy giảm.

## Cấp số nhân

Mỗi bước nhân cùng công bội `r`. Số hạng thứ n là `aₙ = a₁ × r^(n − 1)`. Khi `r ≠ 1`, tổng hữu hạn là `Sₙ = a₁(1 − r^n)/(1 − r)`. Khi `r = 1`, mọi số hạng bằng nhau và tổng là `n × a₁`.

Bắt đầu từ 8 với công bội `1/2` được `8, 4, 2, 1`; tổng bốn số hạng là 15. Dùng [máy tính phân số](/vi/tools/fraction-calculator/) để kiểm tra từng bước. Công bội âm làm dấu các số hạng khác không luân phiên. Với khoản tiết kiệm tăng theo tỷ lệ cố định mỗi kỳ, hãy thử [máy tính lãi kép](/vi/tools/compound-interest-calculator/).
