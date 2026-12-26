## Xác suất gieo hai viên xúc xắc được tổng 7 là bao nhiêu?

Chọn số xúc xắc, số mặt của mỗi viên và tổng mục tiêu. `2d6` nghĩa là hai viên xúc xắc sáu mặt. Mỗi viên công bằng, được gieo độc lập và có các mặt đánh số từ 1 đến số mặt.

Hai viên xúc xắc sáu mặt có **36 kết quả có thứ tự đồng khả năng**. Sáu kết quả có tổng 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) và (6, 1). Xác suất là **6 trên 36**, hay khoảng **16.67%**. Tổng 12 chỉ có một kết quả là (6, 6).

## Đúng, ít nhất hay nhiều nhất?

- **Đúng 7** chỉ tính các lần gieo có tổng bằng 7.
- **Ít nhất 7** bao gồm từ 7 đến 12. Cách này hữu ích khi trò chơi yêu cầu điểm tối thiểu để thành công.
- **Nhiều nhất 7** bao gồm từ 2 đến 7. Dùng khi điểm phải bằng hoặc dưới giới hạn.

Cả hai khoảng đều bao gồm 7 nên mỗi khoảng có 21 kết quả thỏa mãn trên 36. Cộng hai xác suất sẽ tính tổng 7 hai lần.

## Cách tính phân phối

Máy tính bắt đầu với một cách ra mỗi mặt. Với mỗi viên thêm vào, máy kết hợp từng tổng trước đó với mọi mặt có thể và cộng số kết quả có cùng tổng. Các thanh so sánh tần số của từng tổng với tổng xuất hiện nhiều nhất. Số kết quả là chính xác và tỷ lệ phần trăm hiển thị được làm tròn.

Ví dụ, với `4d6` có 10 cách đạt tổng 22 trong 1,296 kết quả có thể, tức khoảng 0.77%. Để gieo ngẫu nhiên, hãy thử [Công cụ gieo xúc xắc](/vi/tools/dice-roller/). Để đếm số lần một mặt xuất hiện trong các lần gieo lặp lại, hãy dùng mô hình nhị thức trong [Máy tính phân phối xác suất](/vi/tools/probability-distribution-calculator/).
