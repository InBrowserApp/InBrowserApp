## Cách tính kỳ vọng từ bảng phân phối xác suất

Trên mỗi dòng, nhập một giá trị có thể xảy ra và xác suất tương ứng. Bạn có thể dán hai cột từ bảng tính sau khi bỏ tiêu đề cột và dấu phân cách hàng nghìn. Dùng số âm để biểu thị khoản lỗ. Xác suất `1/4` cũng có thể viết là `0,25` hoặc `25%`. Nhớ thêm dấu % khi nhập phần trăm.

Giá trị kỳ vọng **E(X) = Σ x · P(x)** là giá trị trung bình về lâu dài. Nhân từng giá trị với xác suất tương ứng rồi cộng các tích lại. Mỗi lần thử chỉ cho một kết quả, còn kỳ vọng có thể không trùng với bất kỳ kết quả nào của một lần thử.

## Ví dụ tìm một xác suất còn thiếu

Giả sử một quầy hàng lỗ 20 vào ngày vắng khách, lãi 10 vào ngày bình thường và lãi 60 vào ngày đông khách. Nhập ba dòng sau, dùng `?` để chỉ xác suất có một ngày đông khách.

```text
-20 25%
10 1/2
60 ?
```

Tổng các xác suất đã biết là 0,75 nên xác suất còn thiếu là **0,25**. Ba giá trị đóng góp vào kỳ vọng lần lượt là −5, 5 và 15. Lợi nhuận kỳ vọng mỗi ngày là **15**, dù không có ngày nào quầy hàng lãi đúng 15.

## Phương sai và độ lệch chuẩn cho biết điều gì?

Phương sai là trung bình có trọng số của bình phương độ lệch giữa từng giá trị và E(X), với trọng số là xác suất tương ứng. Trong ví dụ này, **Var(X) = 825**. Độ lệch chuẩn là căn bậc hai của phương sai, xấp xỉ **28,72** và có cùng đơn vị với lợi nhuận. Hai phương án có cùng kỳ vọng vẫn có thể có mức độ phân tán rất khác nhau.

Máy tính kiểm tra tổng xác suất bằng phân số chính xác rồi mới làm tròn kết quả khi hiển thị. Nếu ba kết quả có khả năng xảy ra như nhau, hãy nhập `1/3` ba lần. Nếu nhập `0,333` ba lần thì tổng chỉ là 0,999. Nếu có trọng số tương đối hoặc tần số, hãy dùng [công cụ tính trung bình có trọng số](../weighted-average-calculator/). Để tìm xác suất theo phân phối chuẩn, nhị thức hoặc Poisson, hãy dùng [máy tính phân phối xác suất](../probability-distribution-calculator/).
