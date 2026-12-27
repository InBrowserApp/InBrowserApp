## Khi nào dùng kiểm định Kruskal–Wallis

Dùng kiểm định hạng này để so sánh các nhóm độc lập theo một kết quả có thứ tự, chẳng hạn điểm hài lòng của khách hàng tại ba cửa hàng hoặc thời gian chờ tại nhiều phòng khám. Kiểm định phù hợp với thang đo thứ bậc và dữ liệu lệch. Mỗi quan sát phải độc lập. Nếu đo lặp lại trên cùng người trong từ ba điều kiện trở lên, hãy cân nhắc kiểm định Friedman.

Dán dữ liệu từ bảng tính, mỗi cột một nhóm. Bỏ tiêu đề và dùng dấu thập phân của ngôn ngữ. Các nhóm có thể khác kích thước. Để ô thiếu trống bằng tab để các giá trị sau vẫn ở đúng cột. Dấu cách phân cách giá trị nhưng không thể biểu thị ô thiếu. Máy tính yêu cầu ít nhất hai quan sát mỗi cột và chạy trong trình duyệt.

## Ví dụ có điểm đồng hạng

Tải ví dụ để so sánh ba nhóm, mỗi nhóm năm điểm. Nhóm đầu có điểm 1, 2, 2, 3 và 4. Khi gộp 15 điểm, hai điểm 2 chiếm hạng 2 và 3 nên mỗi điểm nhận hạng 2,5. Hạng trung bình của ba nhóm lần lượt là 3,4; 8,1 và 12,5.

Thống kê đã hiệu chỉnh đồng hạng là H ≈ 10,5051 với 2 bậc tự do. Giá trị p xấp xỉ là 0,00523. Ở mức ý nghĩa 5%, đây là bằng chứng chống lại giả thuyết không rằng các nhóm có cùng phân phối. Hạng trung bình lớn hơn cho thấy xu hướng có giá trị cao hơn.

## Cách diễn giải H và giá trị p

H đo độ chênh giữa hạng trung bình của từng nhóm và hạng trung bình chung, có trọng số theo kích thước nhóm. Máy tính hiệu chỉnh các giá trị đồng hạng và dùng đuôi trên của phân phối chi bình phương với bậc tự do nhỏ hơn số nhóm một đơn vị. Nếu mọi giá trị bằng nhau, không có biến thiên hạng để kiểm định.

- Phép xấp xỉ có thể không đáng tin cậy nếu một nhóm có dưới năm quan sát hoặc có nhiều giá trị đồng hạng. Với mẫu nhỏ, hãy cân nhắc kiểm định hoán vị.
- Giá trị p thấp không xác định cặp nhóm nào khác nhau. Để so sánh tiếp, hãy cân nhắc kiểm định Dunn với hiệu chỉnh đa kiểm định như phương pháp Holm.
- Khác biệt về hạng có thể phản ánh sự khác biệt về độ phân tán hoặc hình dạng phân phối. Chỉ diễn giải là sự dịch chuyển trung vị khi hình dạng và độ phân tán tương tự nhau. Giá trị p lớn không chứng minh sự bằng nhau.

Với hai nhóm độc lập, [kiểm định Mann–Whitney U](../mann-whitney-u-test-calculator/) cho phép so sánh hai nhóm. Để so sánh trung bình theo các giả định thông thường về phân phối chuẩn và phương sai bằng nhau, dùng [ANOVA một yếu tố](../one-way-anova-calculator/).
