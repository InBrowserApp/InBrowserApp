## Khi nào thứ tự quan trọng?

Nhập số phần tử phân biệt **n** và số phần tử cần chọn **r**. Cả hai kết quả cập nhật khi bạn nhập. Để quyết định dùng kết quả nào, hãy xem việc đổi chỗ hai phần tử được chọn có làm thay đổi kết quả không.

- **Tổ hợp (nCr).** Chọn 3 người từ 10 người lập đội. Cùng ba người luôn là một đội bất kể thứ tự. Có **120** đội có thể.
- **Chỉnh hợp (nPr).** Trao huy chương vàng, bạc, đồng cho 3 trong cùng 10 người. Đổi người nhận vàng và bạc tạo kết quả khác. Có **720** cách xếp hạng.

Không lặp thì vị trí thứ nhất có 10 lựa chọn, thứ hai có 9 và thứ ba có 8, được `10 × 9 × 8 = 720`. Mỗi đội xuất hiện theo `3! = 6` thứ tự, nên chia cho 6 được 120. Tổng quát, `nPr = n! / (n − r)!` và `nCr = nPr / r!`. Dấu chấm than biểu thị giai thừa, với `0! = 1`.

## Nếu một phần tử có thể được chọn nhiều lần?

Bật **Cho phép lặp** để dùng lại phần tử. Mã ba chữ số dùng các chữ số từ 0 đến 9 có `10³ = 1000` khả năng, gồm cả 000. Với lựa chọn có thứ tự, công thức là `n^r`. Với lựa chọn không thứ tự, chẳng hạn ba viên kem từ mười vị, dùng `C(n + r − 1, r)`, được `C(12, 3) = 220` tổ hợp vị.

Chọn không phần tử có một khả năng là lựa chọn rỗng. Mọi kết quả đều là số nguyên chính xác. Sao chép kết quả để giữ mọi chữ số. Để tính xác suất có số lần thành công cụ thể trong các phép thử độc lập, dùng tùy chọn nhị thức trong [máy tính phân phối xác suất](/vi/tools/probability-distribution-calculator/).
