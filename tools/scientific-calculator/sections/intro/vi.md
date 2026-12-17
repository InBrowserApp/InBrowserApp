## Cách sử dụng máy tính khoa học

Nhập biểu thức hoặc dùng bàn phím trên màn hình rồi nhấn **=** hoặc Enter. Ví dụ, `sqrt(3^2 + 4^2)` cho kết quả 5. Dùng `*` hoặc `×` giữa các thừa số, kể cả trước dấu ngoặc và hằng số. Chẳng hạn, `2*pi*5` tính chu vi hình tròn có bán kính 5.

Dùng **Ans** để lấy lại kết quả của phép tính thành công gần nhất. Ví dụ, tính `12 × 8` rồi nhập `Ans ÷ 4` để nhận kết quả 24. Bạn có thể sao chép kết quả hiển thị sang tài liệu khác.

## Chọn độ hay radian?

Chọn độ khi tính với các góc như 30°, 45° hoặc 90°. Khi dùng đơn vị độ, `sin(30)` bằng 0,5. Nếu chọn radian, hãy nhập `sin(pi/6)` để được cùng kết quả. Đơn vị góc cũng áp dụng cho kết quả của các hàm lượng giác ngược. Ví dụ, `asin(0.5)` cho kết quả 30 độ hoặc xấp xỉ 0,5236 radian.

## Hàm và thứ tự thực hiện phép tính

`log(1000)` là logarit cơ số 10 của 1000, có giá trị bằng 3. Logarit tự nhiên `ln(e)` bằng 1. Giai thừa của một số nguyên dương là tích các số nguyên từ 1 đến số đó, nên `5!` bằng 120. Máy tính hỗ trợ giai thừa của số nguyên từ 0 đến 170, trong đó `0! = 1`.

Các phép tính trong ngoặc được thực hiện trước. Thứ tự ưu tiên tiếp theo là giai thừa, lũy thừa, nhân và chia, cuối cùng là cộng và trừ. Khi có nhiều phép nâng lũy thừa liên tiếp, máy tính thực hiện từ phải sang trái. Ví dụ, `2^3^2` bằng 512. Dấu trừ ở đầu biểu thức được áp dụng sau phép nâng lũy thừa nên `-3^2` bằng −9, còn `(-3)^2` bằng 9.

## Độ chính xác và giới hạn

Kết quả là số thực, hiển thị tối đa 15 chữ số có nghĩa. Với số rất nhỏ, có thể dùng ký hiệu khoa học như `1.2e-5`. Không dùng dấu phân cách hàng nghìn. Giá trị tuyệt đối của số khác 0 phải lớn hơn hoặc bằng `1e-300` và nhỏ hơn `1e308`. Đối số của hàm lượng giác có giá trị tuyệt đối tối đa là `1e12`.

Phép chia cho 0, căn bậc hai của số âm và logarit của số không dương đều không xác định trong tập số thực. Gần góc mà hàm tang không xác định, chỉ cần thay đổi góc một chút cũng có thể làm kết quả thay đổi rất lớn.
