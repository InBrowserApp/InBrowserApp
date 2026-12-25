## Cách tính khoảng tin cậy cho trung bình

Với các phép đo độc lập khi chưa biết độ lệch chuẩn tổng thể, nhập cỡ mẫu, trung bình mẫu và độ lệch chuẩn **mẫu** (tính bằng `n − 1`). Nếu có từng giá trị, hãy dùng [máy tính độ lệch chuẩn](../standard-deviation-percentile-calculator/) trước.

Giả sử 25 lần giao hàng mất trung bình 40 phút với độ lệch chuẩn mẫu 5 phút. Sai số chuẩn là `5 / √25 = 1` phút. Ở mức tin cậy 95% với 24 bậc tự do, giá trị tới hạn t khoảng 2,064. Cộng và trừ biên sai số được khoảng **37,94 đến 42,06 phút** cho trung bình tổng thể. Từng lần giao có thể lâu hơn nhiều. Với mẫu nhỏ, phương pháp t giả định tổng thể gần phân phối chuẩn; độ lệch mạnh hoặc ngoại lệ có thể làm sai lệch kết quả.

## Ước lượng tỷ lệ từ số lần

Nếu 60 trong 100 người trả lời có, nhập 100 và 60. Tỷ lệ mẫu là 60%, khoảng điểm Wilson 95% xấp xỉ **50,20% đến 69,06%**. Dùng các quan sát độc lập với hai kết quả có thể và cùng xác suất thành công.

Giới hạn Wilson nằm trong 0% đến 100% ngay cả khi số lần nhỏ. Với 0 lần thành công trong 10 phép thử, giới hạn trên 95% vẫn khoảng 27,75%. Khoảng đối xứng đơn giản dựa trên tỷ lệ mẫu sẽ có độ rộng bằng 0 trong trường hợp này.

## Độ tin cậy 95% nghĩa là gì?

Với nhiều mẫu ngẫu nhiên tương đương, khoảng 95% các khoảng được tính theo cách này sẽ chứa giá trị tổng thể thực khi các giả định mô hình đúng. Tỷ lệ bao phủ thực tế có thể thay đổi, nhất là với số đếm rời rạc. Phần trăm này mô tả quy trình, không cho biết tỷ lệ quan sát nằm trong khoảng.

Tăng mức tin cậy làm khoảng rộng hơn với cùng dữ liệu. Mẫu lớn hơn thường làm khoảng hẹp hơn nhưng không sửa được sai lệch chọn mẫu. Để lập kế hoạch khảo sát theo biên sai số mong muốn, dùng [máy tính cỡ mẫu khảo sát](../survey-sample-size-calculator/).
