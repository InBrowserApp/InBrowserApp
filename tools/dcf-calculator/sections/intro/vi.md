## Nên dùng dòng tiền nào để định giá DCF?

Bắt đầu với dòng tiền tự do cho doanh nghiệp (FCFF) của một năm mang tính đại diện. Một cách ước tính phổ biến là lấy lợi nhuận hoạt động sau thuế cộng khấu hao và phân bổ, rồi trừ chi tiêu vốn và phần tăng vốn lưu động hoạt động. Dòng tiền này thuộc về cả bên cho vay và cổ đông. Dòng tiền sau lãi vay hoặc trả nợ cần được điều chỉnh trước khi chiết khấu bằng [chi phí sử dụng vốn bình quân gia quyền](../wacc-calculator/).

Dùng cùng một loại tiền tệ và đơn vị. Nếu dòng tiền và nợ ròng tính bằng triệu, số cổ phiếu cũng cần nhập theo triệu. Doanh nghiệp có tiền mặt nhiều hơn nợ sẽ có nợ ròng âm.

## Hai giai đoạn kết hợp như thế nào

Áp dụng tốc độ tăng trưởng hằng năm cho FCFF của năm trước. Nếu giảm 5%, dòng tiền năm đầu tiên sẽ giảm từ 100 xuống 95. Chiết khấu dòng tiền cuối mỗi năm bằng cách chia cho `(1 + WACC)^year`. Với những năm sau, nhân dòng tiền dự báo cuối cùng với `1 + g` rồi chia cho `WACC − g`, trong đó g là tỷ lệ tăng trưởng vĩnh viễn. Kết quả là giá trị cuối kỳ tại cuối giai đoạn dự báo. Chiết khấu giá trị này về hiện tại trước khi cộng vào giá trị hiện tại của các dòng tiền dự báo.

Ví dụ, với FCFF hằng năm là 100, tăng trưởng bằng không và tỷ lệ chiết khấu 10%, năm năm đầu có giá trị hiện tại là 379,08. Các năm còn lại đóng góp 620,92. Giá trị doanh nghiệp là 1.000. Trừ nợ ròng 200 và chia 800 còn lại cho 40 cổ phiếu để được **20 trên mỗi cổ phiếu**.

## Ước tính nhạy cảm đến mức nào?

Giữ nguyên các giả định khác trong ví dụ, tăng tỷ lệ tăng trưởng vĩnh viễn lên 2% sẽ nâng ước tính lên khoảng **24,27 trên mỗi cổ phiếu**. Khi tăng trưởng tiến gần WACC, một thay đổi nhỏ có thể ảnh hưởng rất lớn đến kết quả. Hãy thử nhiều giả định. Mô hình đơn giản này không bao gồm các điều chỉnh như cổ phiếu ưu đãi và lợi ích cổ đông thiểu số. Với các dòng tiền có giá trị khác nhau và cách đều nhau về thời gian, hãy dùng [máy tính NPV](../npv-calculator/).
