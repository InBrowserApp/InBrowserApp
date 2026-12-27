## Cách tính nguy cơ tương đối từ bảng 2×2

So sánh hai nhóm độc lập được quan sát trong cùng khoảng thời gian. Nhập số biến cố ở cột đầu và số không có biến cố ở cột thứ hai. Mỗi quan sát chỉ được đếm một lần. Nhóm B là nhóm tham chiếu. Bạn có thể dán hai hàng từ bảng tính mà không kèm nhãn hay tổng. Phép tính được thực hiện trong trình duyệt.

Ví dụ, 20 trong 100 đơn hàng từ kho A đến muộn, so với 10 trong 100 đơn từ kho B. Tải ví dụ hoặc dán các số sau.

```text
20 80
10 90
```

Nguy cơ giao muộn là 20% ở A và 10% ở B. Nguy cơ tương đối bằng 2, nên khả năng giao muộn ở A gấp đôi B. Chênh lệch tuyệt đối là 10 điểm phần trăm. Đổi chỗ hai hàng cho tỷ số nguy cơ 0,5 và chênh lệch −10 điểm phần trăm.

## Tỷ số nguy cơ và tỷ số odds

Nguy cơ là số biến cố chia cho tổng số trong nhóm. Odds là số biến cố chia cho số không có biến cố. Trong ví dụ, tỷ số odds là `(20/80)/(10/90) = 2.25`. Odds cao hơn 125%, còn nguy cơ cao hơn 100%. Hai tỷ số có thể khác nhau đáng kể khi kết cục thường gặp.

Nếu đối tượng được chọn theo kết cục, như trong nghiên cứu bệnh-chứng, tỷ lệ theo hàng thường không thể ước tính nguy cơ quần thể. Hãy dùng tỷ số odds cho thiết kế này. Với các quan sát ghép cặp trên cùng đối tượng, hãy cân nhắc [kiểm định McNemar](../mcnemar-test-calculator/).

## Đọc khoảng tin cậy 95%

Máy tính dùng phương pháp log Katz cho nguy cơ tương đối và phương pháp log Woolf cho tỷ số odds mẫu. Mỗi khoảng được tính trên thang log rồi chuyển đổi trở lại. Trong ví dụ, khoảng xấp xỉ là 0,987 đến 4,05 cho RR và 0,994 đến 5,09 cho OR. Cả hai đều chứa 1, nên dữ liệu vẫn phù hợp với khả năng không có khác biệt dù các ước lượng điểm khác 1.

Một ô bằng 0 sẽ làm cả hai khoảng không được hiển thị. Máy tính giữ nguyên số liệu, không cộng 0,5. Với mẫu độc lập nhỏ, [kiểm định chính xác Fisher](../fishers-exact-test-calculator/) cung cấp kiểm định chính xác về mối liên hệ. Để ước tính một tỷ lệ biến cố, hãy dùng [máy tính khoảng tin cậy](../confidence-interval-calculator/).
