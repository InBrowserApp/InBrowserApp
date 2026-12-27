## Kênh có thể dẫn bao nhiêu nước?

Chọn **Tìm lưu lượng** để ước tính lưu lượng khi biết độ sâu nước. Chọn **Tìm độ sâu** để ước tính độ sâu dòng đều ứng với lưu lượng mục tiêu. Đo độ sâu theo phương thẳng đứng từ đáy đến mặt nước. Khi đổi đơn vị, kích thước và lưu lượng được chuyển đổi theo.

- Với kênh chữ nhật, nhập chiều rộng trong lòng và đặt độ dốc mái bằng 0.
- Với kênh hình thang có mỗi mái mở rộng 2 m theo phương ngang ứng với 1 m chiều cao, nhập 2. Dùng chiều rộng đáy phẳng, không tính mái.
- Với kênh chữ V đối xứng, đặt chiều rộng đáy bằng 0 và nhập độ dốc mái dương.

Nhập độ dốc dọc đáy kênh dưới dạng phần trăm. Độ giảm 1 m trên 1.000 m là 0,1%. Dùng [máy tính độ dốc](../slope-calculator/) nếu biết độ giảm và khoảng cách ngang. Chọn hệ số nhám Manning n theo lớp lót và tình trạng thực tế. Cỏ và rác làm tăng sức cản, do đó n lớn hơn cho lưu lượng nhỏ hơn ở cùng độ sâu.

## Ví dụ kênh chữ nhật

Với chiều rộng đáy 2 m, độ sâu 1 m và thành đứng, diện tích dòng chảy là 2 m². Đáy và hai thành ướt tạo chu vi ướt 4 m. Không tính mặt thoáng. Vì vậy bán kính thủy lực là 0,5 m. Khi độ dốc đáy là 0,1% và n là 0,015, vận tốc trung bình khoảng 1,328 m/s và lưu lượng là 2,656 m³/s.

## Phương trình Manning và độ sâu dòng đều

Với chiều rộng đáy b, độ sâu y và độ dốc mái z, diện tích là `A = y(b + zy)` và chu vi ướt là `P = b + 2y√(1 + z²)`. Bán kính thủy lực là `R = A/P`. Khi độ dốc S ở dạng thập phân, các phương trình hệ mét là `V = R^(2/3) × √S / n` và `Q = AV`. Kích thước tính bằng feet được đổi sang mét để tính toán. Máy tính tìm độ sâu dòng đều bằng cách điều chỉnh y cho đến khi lưu lượng tính được bằng lưu lượng mục tiêu.

Ước tính này giả định độ dốc năng lượng bằng độ dốc đáy. Nước dềnh, khúc cong và thay đổi mặt cắt có thể làm thay đổi mực nước. Cần tính riêng chiều cao an toàn khi so sánh độ sâu với chiều cao bờ. Với ống chảy đầy và đã biết vận tốc, dùng [máy tính lưu lượng ống](../pipe-flow-rate-calculator/).
