## Khi nào dùng kiểm định McNemar

Dùng kiểm định này khi mỗi người hoặc đối tượng có hai kết quả có/không. Ví dụ, so sánh câu trả lời cho cùng một câu hỏi trước và sau hội thảo. Các cặp phải độc lập với nhau và chỉ gồm những cặp đầy đủ. Tổng riêng ở hai thời điểm không cho biết có bao nhiêu người thay đổi câu trả lời.

Bạn cũng có thể so sánh hai bộ phân loại trên cùng tập kiểm thử. Dùng mô hình thứ nhất cho hàng và mô hình thứ hai cho cột. Tính dự đoán đúng là Có và sai là Không. Chỉ xem [ma trận nhầm lẫn](../confusion-matrix-calculator/) của từng mô hình không cho biết chúng có dự đoán sai cùng trường hợp hay không.

## Cách nhập bảng theo cặp

Dán hai hàng sau vào bất kỳ ô nào hoặc tải ví dụ. Hàng đầu gồm những người trả lời Có trước đó. Cột đầu gồm những người trả lời Có sau đó.

```text
18  2
12  18
```

Trong 50 người, 18 người trả lời Có cả hai lần và 18 người trả lời Không cả hai lần. Hai người đổi từ Có sang Không, còn 12 người đổi từ Không sang Có. Tỷ lệ trả lời Có tăng từ 40% lên 60%, tức tăng 20 điểm phần trăm.

## Cách tính giá trị p chính xác

Gọi `b` là số cặp đổi từ Có sang Không và `c` là số cặp đổi từ Không sang Có. Theo giả thuyết không rằng các tỷ lệ biên bằng nhau, hai hướng thay đổi có xác suất bằng nhau trong số các cặp thay đổi. Với `X ~ Binomial(b + c, 0.5)`, giá trị p hai phía là `min(1, 2 × P(X ≤ min(b, c)))`.

Ở đây có 14 cặp thay đổi và số nhỏ hơn là 2, cho `p ≈ 0.01294`. Đây là bằng chứng chống lại giả thuyết tỷ lệ bằng nhau, nhưng không chứng minh hội thảo gây ra thay đổi. Khi không ai thay đổi, máy tính hiển thị tỷ lệ và để trống giá trị p.

Kiểm định chính xác vẫn dùng được khi có ít cặp bất đồng. Phần mềm dùng phép xấp xỉ chi bình phương, có hoặc không hiệu chỉnh liên tục, có thể cho kết quả khác. Với kết quả nhị phân của hai nhóm độc lập, dùng [kiểm định chính xác Fisher](../fishers-exact-test-calculator/). Với phép đo số theo cặp, hãy cân nhắc [kiểm định t theo cặp](../paired-t-test-calculator/).
