## Chọn phân phối xác suất

Dùng **phân phối chuẩn** cho biến liên tục có phân phối dạng hình chuông. Giá trị trung bình `μ` xác định tâm, còn độ lệch chuẩn `σ` quyết định độ phân tán. Phân phối chuẩn tắc có `μ = 0` và `σ = 1`.

Dùng **phân phối nhị thức** để đếm số lần thành công trong `n` phép thử độc lập có cùng xác suất thành công `p`. Dùng **phân phối Poisson** để đếm số lần xảy ra sự kiện trong một khoảng thời gian hoặc không gian xác định, khi các sự kiện xảy ra độc lập với tốc độ trung bình không đổi. Tham số `λ` là số lần xảy ra kỳ vọng trong khoảng đó.

## Nhập biến cố và các cận

Chọn **Tối đa** để tính `P(X ≤ x)`, **Ít nhất** để tính `P(X ≥ x)` hoặc **Trong khoảng** để tính `P(a ≤ X ≤ b)`. Nhập cận là số nguyên cho phân phối nhị thức hoặc Poisson. Phép tính bao gồm cả hai cận, nên khoảng từ 2 đến 4 tính cả 2, 3 và 4. **Đúng bằng** cho biết xác suất ứng với đúng một số lần xảy ra cụ thể.

Với phân phối chuẩn, cận có thể là số thập phân. Vì đây là phân phối liên tục, xác suất tại một điểm bằng 0 nên việc tính cả điểm đầu hoặc cuối không làm thay đổi kết quả. Công cụ hiển thị xác suất dưới dạng số từ 0 đến 1 và dưới dạng phần trăm.

## Ví dụ tính xác suất

- **Chuẩn.** Với `μ = 0` và `σ = 1`, xác suất trong khoảng từ `−1` đến `1` xấp xỉ `0,68268949`, tức `68,268949%`.
- **Nhị thức.** Với `n = 10` và `p = 0,5`, xác suất có đúng `5` lần thành công là `0,24609375`, tức `24,609375%`.
- **Poisson.** Với `λ = 3`, xác suất xảy ra tối đa `2` lần xấp xỉ `0,42319008`, tức `42,319008%`.
