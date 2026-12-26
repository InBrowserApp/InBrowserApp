## Khi nào dùng kiểm định chính xác Fisher

Dùng kiểm định này để so sánh hai nhóm độc lập khi mỗi quan sát có một trong hai kết quả. Kiểm định dùng được với số đếm nhỏ, kể cả ô bằng 0, khi [phép xấp xỉ chi bình phương](../chi-square-test-calculator/) có thể không đáng tin cậy. Chỉ đếm mỗi quan sát một lần. Câu trả lời trước và sau thay đổi của cùng một người cần phương pháp cho dữ liệu cặp như kiểm định McNemar.

## Cách nhập bảng chéo 2×2

Giả sử 1 trong 10 khách hàng nhóm A gia hạn đăng ký, so với 11 trong 14 người nhóm B. Nhập số người gia hạn dưới **Có** và không gia hạn dưới **Không**. Dán hai hàng này vào bất kỳ ô nào hoặc tải ví dụ.

```text
1   9
11  3
```

Tỷ số odds mẫu là `(1 × 3) / (9 × 11)`, khoảng **0,0303**. Giá trị này so sánh odds, không phải tỷ lệ phần trăm gia hạn. Tử số bằng 0 cho kết quả 0, mẫu số bằng 0 cho kết quả ∞. Không áp dụng hiệu chỉnh. Phần mềm báo cáo ước lượng tỷ số odds có điều kiện có thể cho kết quả khác.

## Cách diễn giải giá trị p

Khi cố định tổng hàng và cột, số người gia hạn trong nhóm A tuân theo phân phối siêu bội dưới giả thuyết độc lập. Giá trị p hai phía cộng xác suất của mọi bảng có xác suất nhỏ hơn hoặc bằng bảng quan sát. Ở đây **p ≈ 0,00275946**. Đây là bằng chứng về mối liên hệ, nhưng không cho biết nguyên nhân của sự khác biệt.

Chỉ dùng kiểm định một phía nếu đã chọn hướng trước khi xem dữ liệu. Với odds nhóm A thấp hơn, tính các bảng có tối đa một người gia hạn trong A; với odds cao hơn, tính các bảng có ít nhất một người. Cả hai phía đều bao gồm bảng quan sát. Với thí nghiệm lớn hơn nhằm đo mức tăng chuyển đổi, hãy thử [máy tính kiểm định A/B](../ab-test-significance-calculator/).
