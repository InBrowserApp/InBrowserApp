## Cách đo cuộn cảm lõi không khí

Dùng cho cuộn dây hình trụ không có lõi từ, quấn một lớp với các vòng cách đều nhau. Đường kính trung bình D là khoảng cách giữa tâm hai tiết diện dây ở hai phía đối diện của cuộn dây. Nếu quấn sát khuôn đường kính 24,4 mm bằng dây có đường kính 1 mm tính cả lớp cách điện, đường kính trung bình là 25,4 mm. Chiều dài cuộn dây ℓ là chiều dài phần quấn dọc theo trục, không tính hai đầu dây nối. Đây không phải tổng chiều dài sợi dây trên ống cuốn.

Chọn một đơn vị chiều dài chung cho cả hai kích thước. Với cuộn dây có sẵn, chọn “Độ tự cảm” rồi đếm số vòng trọn vẹn. Khi thiết kế cuộn dây, chọn “Số vòng dây” rồi nhập độ tự cảm mong muốn theo nH, µH hoặc mH.

## Công thức Wheeler cho cuộn dây một lớp

Khi bán kính trung bình `r = D / 2` và chiều dài cuộn dây `ℓ` đều tính bằng inch, độ tự cảm gần đúng tính bằng microhenry là `L = r² × N² / (9r + 10ℓ)`. Công cụ quy đổi kích thước theo hệ mét với 1 inch bằng 25,4 mm.

Với cuộn dây đường kính 1 inch, dài 1 inch và có 20 vòng, ta có `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)`, tức khoảng 6,90 µH. Nếu tăng gấp đôi số vòng và giữ nguyên đường kính cùng chiều dài, độ tự cảm ước tính tăng gấp bốn lần.

## Cần quấn bao nhiêu vòng để đạt 10 µH?

Với cùng kích thước trên, giải phương trình tìm N cho kết quả khoảng 24,08 vòng. Khi giữ nguyên chiều dài cuộn dây, 24 vòng cho khoảng 9,93 µH và 25 vòng cho khoảng 10,78 µH. Điều chỉnh khoảng cách giữa các vòng để giữ nguyên chiều dài phần quấn. Nếu không đủ chỗ quấn dây, hãy thay đổi kích thước rồi tính lại. [Công cụ chuyển đổi cỡ dây AWG](/vi/tools/awg-wire-size-converter/) cho biết đường kính dây trần. Hãy chừa thêm chỗ cho lớp cách điện.

## Khi nào cần đo độ tự cảm thực tế?

Công thức gần đúng này phù hợp nhất khi chiều dài cuộn dây lớn hơn 0,4 lần đường kính. Số vòng quá ít, khoảng cách giữa các vòng quá lớn, kim loại ở gần và điện dung ký sinh có thể làm thay đổi kết quả. Cuộn cảm lõi ferit, cuộn dây nhiều lớp và cuộn dây xoắn ốc phẳng cần mô hình tính khác. Khi chỉnh tần số cộng hưởng, hãy dùng đồng hồ đo độ tự cảm của cuộn dây đã quấn xong rồi nhập giá trị đo được vào [máy tính tần số cộng hưởng LC](/vi/tools/lc-resonant-frequency-calculator/).
