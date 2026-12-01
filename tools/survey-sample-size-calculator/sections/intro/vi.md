## Chọn độ chính xác cần đạt

Dùng công cụ này để lên kế hoạch lấy mẫu ngẫu nhiên đơn nhằm ước lượng một tỷ lệ trong khảo sát, chẳng hạn tỷ lệ khách hàng trả lời có cho một câu hỏi. Mức tin cậy 95% nghĩa là nếu lặp lại việc lấy mẫu nhiều lần, khoảng 95% các khoảng tin cậy tính theo phương pháp này sẽ chứa tỷ lệ thực của tổng thể. Sai số biên 5% tương ứng với ±5 điểm phần trăm.

Nếu chưa có ước tính trước đó, dùng 50% cho tỷ lệ dự kiến trong tổng thể. Với cùng sai số biên và mức tin cậy, tỷ lệ 50% cho cỡ mẫu cần thiết lớn nhất. Nếu đã có ước tính đáng tin cậy, hãy dùng ước tính đó để lên kế hoạch cho câu hỏi khảo sát.

## Cách tính cỡ mẫu

Với tổng thể lớn hoặc chưa biết quy mô, dùng công thức `n₀ = z² × p × (1 − p) / e²`. Trong đó `z` là giá trị tới hạn của phân phối chuẩn tắc ứng với mức tin cậy, `p` là tỷ lệ dự kiến trong tổng thể và `e` là sai số biên. Hãy nhập các thông số dưới dạng phần trăm. Công thức dùng dạng thập phân, nên 5% được đổi thành 0,05. Khi kết quả cần đo hiếm gặp hoặc cỡ mẫu dự kiến nhỏ, phép xấp xỉ chuẩn có thể khiến tỷ lệ các khoảng tin cậy chứa tỷ lệ thực của tổng thể thấp hơn mức tin cậy đã chọn.

Với tổng thể có quy mô `N` đã biết, công thức hiệu chỉnh tổng thể hữu hạn là `n = N × n₀ / (N + n₀ − 1)`. Công thức này áp dụng khi lấy mẫu không hoàn lại. Công cụ làm tròn kết quả cuối cùng lên số nguyên để xác định số phiếu trả lời hoàn chỉnh cần thu thập.

## Ví dụ tính cỡ mẫu

Với mức tin cậy 95%, sai số biên 5 điểm phần trăm và tỷ lệ dự kiến trong tổng thể là 50%, một tổng thể lớn cần **385 phiếu trả lời hoàn chỉnh**. Với cùng thông số và tổng thể gồm 1.000 người, cỡ mẫu cần thiết là **278 phiếu trả lời hoàn chỉnh**. Nếu dự kiến có người không trả lời khảo sát, hãy tính riêng số lời mời cần gửi để thu đủ số phiếu.
