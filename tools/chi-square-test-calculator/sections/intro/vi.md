## Cách kiểm định mối liên hệ giữa hai biến phân loại

Dùng một hàng cho mỗi nhóm và một cột cho mỗi phương án trả lời. Nhập tần số của các quan sát độc lập. Mỗi người hoặc đối tượng chỉ xuất hiện trong một ô. Không nhập tỷ lệ phần trăm, tiêu đề hoặc tổng. Bạn có thể dán trực tiếp các ô từ bảng tính.

Giả sử hai cửa hàng mỗi nơi khảo sát 60 khách hàng khác nhau về phương thức giao hàng ưa thích. Các cột lần lượt là nhận tại cửa hàng, giao tiêu chuẩn và giao nhanh.

```text
30  20  10
10  20  30
```

## Cách tính tần số kỳ vọng và χ²

Nếu cửa hàng và sở thích độc lập, mỗi tần số kỳ vọng bằng tổng hàng nhân tổng cột rồi chia cho cỡ mẫu. Ở đây mỗi ô có tần số kỳ vọng 60 × 40 ÷ 120 = **20**. Bảng kỳ vọng giữ nguyên thứ tự đầu vào.

Với mỗi ô, lấy bình phương chênh lệch giữa tần số quan sát và kỳ vọng chia cho tần số kỳ vọng. Ô đầu đóng góp (30 − 20)² ÷ 20 = 5. Cộng cả sáu giá trị được **χ² = 20**. Bậc tự do là (số hàng − 1) × (số cột − 1), bằng **2**.

## Giá trị p có nghĩa là gì?

Giả sử có tính độc lập, xác suất xấp xỉ để thống kê lớn ít nhất như vậy là **0.0000454**. Đây là bằng chứng về mối liên hệ nhưng không chứng minh quan hệ nhân quả. V của Cramér mô tả độ mạnh của mối liên hệ trên thang từ 0 đến 1. Ví dụ này có giá trị khoảng **0.408**.

Máy tính dùng kiểm định Pearson không hiệu chỉnh liên tục Yates, nên kết quả cho bảng 2 × 2 có thể khác phần mềm áp dụng hiệu chỉnh. Tần số kỳ vọng nhỏ làm phép xấp xỉ kém tin cậy. Với bảng 2 × 2 thưa, hãy cân nhắc kiểm định chính xác Fisher. Để so sánh trung bình hai nhóm thay vì tần số, dùng [kiểm định t hai mẫu](../two-sample-t-test-calculator/).
