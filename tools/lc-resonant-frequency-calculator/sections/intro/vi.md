## Điều chỉnh mạch LC

Chọn đại lượng cần tính và nhập hai giá trị đã biết. Ví dụ, cuộn cảm 10 µH và tụ điện 100 pF cộng hưởng ở khoảng **5,033 MHz**. Để điều chỉnh cuộn dây đó đến **5 MHz**, chọn điện dung rồi nhập 5 MHz và 10 µH. Giá trị lý tưởng khoảng **101,32 pF**. Dùng [máy tính ghép tụ điện](../series-parallel-capacitor-calculator/) để thử các giá trị sẵn có.

## Cộng hưởng LC hoạt động như thế nào?

Năng lượng chuyển qua lại giữa từ trường của cuộn cảm và điện trường của tụ điện. Khi cộng hưởng, [độ lớn điện kháng](../reactance-calculator/) của hai linh kiện bằng nhau. Mạch LC nối tiếp lý tưởng có trở kháng bằng không tại cộng hưởng, còn mạch cộng hưởng LC song song lý tưởng có trở kháng vô hạn.

- Tần số cộng hưởng theo hertz — `f = 1 / (2π√(LC))`
- Điện cảm theo henry — `L = 1 / ((2πf)²C)`
- Điện dung theo farad — `C = 1 / ((2πf)²L)`

Chỉ tăng gấp đôi một giá trị linh kiện sẽ chia tần số cho √2. Tăng gấp đôi cả hai sẽ làm tần số giảm một nửa.

## Dung sai linh kiện làm dịch tần số bao nhiêu?

Chọn dung sai đối xứng của từng linh kiện hoặc đặt 0% để giữ cố định giá trị đó. Với 10 µH ±5% và 100 pF ±10%, tần số thấp nhất khoảng **4,683 MHz** khi cả hai giá trị đều lớn nhất. Tần số cao nhất khoảng **5,443 MHz** khi cả hai đều nhỏ nhất.

Đây là các giới hạn trường hợp xấu nhất của mô hình lý tưởng. Khi tính giá trị linh kiện, dải tần dùng giá trị tính được chưa làm tròn. Điện dung ký sinh, tổn hao cuộn dây và tải có thể thay đổi đáp ứng đo được. Dùng [đồ thị Bode RLC](../rc-rlc-bode-plot/) để tìm hiểu điện trở và băng thông.
