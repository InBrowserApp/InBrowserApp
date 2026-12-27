## Mỗi gối đỡ chịu bao nhiêu tải trọng?

Dầm đơn giản có gối khớp tại đầu trái A và gối con lăn tại đầu phải B. Tải trọng tập trung gần A tạo lực lớn hơn lên A. Tải phân bố đều trên toàn nhịp làm tăng lực tại hai gối như nhau. Kết quả cho biết lực hướng lên mà các gối tác dụng lên dầm.

Chọn đơn vị đo rồi nhập khoảng cách giữa các gối. Khi đổi đơn vị, các số đã nhập được giữ nguyên. Thêm một dòng cho mỗi lực hướng xuống và đo mọi vị trí từ A. Để tính tự trọng của dầm, chia tổng trọng lượng cho chiều dài và đưa giá trị đó vào tải phân bố đều.

## Ví dụ với tải tập trung và tải phân bố đều

Trên dầm dài 6 m, tải trọng 12 kN tác dụng cách A 2 m. Tải phân bố đều 2 kN/m tạo hợp lực 12 kN tác dụng tại trung điểm, cách A 3 m. Tổng lực hướng xuống là 24 kN.

[Mô men lực](../torque-calculator/) bằng lực nhân với khoảng cách vuông góc từ điểm đặt lực đến điểm quay. Đối với A, các tải tạo mô men `12 × 2 + 12 × 3 = 60 kN·m`. Phản lực tại B cân bằng mô men đó nên `R_B = 60 ÷ 6 = 10 kN`. Phản lực bên trái là `R_A = 24 − 10 = 14 kN`. Kiểm tra tổng hai phản lực bằng 24 kN.

## Phạm vi áp dụng

Nếu chỉ có tải phân bố đều, hãy xóa các tải tập trung. Nếu chỉ có tải tập trung, hãy để trống tải phân bố đều. Tải đặt ngay trên gối được gối đó chịu hoàn toàn. Nhiều vật treo tạo cùng phản lực như tổng trọng lượng của chúng tác dụng tại [khối tâm](../center-of-mass-calculator/).

Mô hình giả định tải trọng thẳng đứng tĩnh, không có phần dầm nhô ra và không có ngẫu lực đặt vào. Mô hình không kiểm tra độ bền, độ võng của dầm hoặc khả năng chịu lực của gối. Dùng [đơn vị lực](../force-calculator/) như newton cho tải tập trung. Kilôgam là đơn vị khối lượng.
