## VSWR 2:1 phản xạ bao nhiêu công suất?

Chọn VSWR và nhập 2. Khoảng 11,11% công suất tới bị phản xạ. Khi 100 W đến cổng anten, khoảng 11,11 W quay lại và 88,89 W được tiếp nhận. Suy hao không phối hợp khoảng 0,512 dB. Một phần công suất tiếp nhận có thể thành nhiệt nên chỉ số này không xác định được công suất bức xạ.

## Suy hao phản xạ và S11 trái dấu

Máy phân tích mạng hiển thị độ lớn log của S11 là −20 dB khi bảng thông số có thể ghi suy hao phản xạ 20 dB. Chọn giá trị đo đang có và giữ nguyên dấu. Cả hai cho độ lớn hệ số phản xạ 0,1, VSWR khoảng 1,22:1 và công suất phản xạ chỉ 1%. Suy hao phản xạ cao hơn nghĩa là phản xạ ít hơn.

## Chuyển đổi giữa các phép đo RF

Với cổng thụ động có trở kháng tham chiếu thực, `r = |Γ|` là biên độ điện áp phản xạ chia biên độ tới. Phần công suất phản xạ là `r²` và tỷ số sóng đứng điện áp là `(1 + r) / (1 − r)`. Suy hao phản xạ là `−20 log₁₀(r)` dB và suy hao không phối hợp là `−10 log₁₀(1 − r²)` dB.

Phối hợp hoàn hảo cho VSWR 1:1 và suy hao phản xạ vô hạn. Khi phản xạ toàn phần, VSWR vô hạn và suy hao phản xạ bằng 0. Dùng công suất phản xạ 0% hoặc 100% để kiểm tra giới hạn. So sánh phép đo tại cùng tần số và mặt phẳng tham chiếu. Đường tiếp điện có tổn hao có thể che giấu phối hợp anten kém. Khi [chỉnh anten lưỡng cực](/vi/tools/dipole-antenna-length-calculator/), VSWR thấp không đủ chứng minh cộng hưởng hay cho biết dấu của [điện kháng](/vi/tools/reactance-calculator/).
