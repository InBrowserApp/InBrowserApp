## Đọc biểu đồ Q-Q chuẩn như thế nào?

Dán một cột số đo hoặc phần dư của mô hình vào Mẫu A. Trục dọc biểu thị các giá trị quan sát đã sắp xếp tăng dần. Trục ngang biểu thị các phân vị tương ứng của phân phối chuẩn tắc. Nếu các điểm gần như nằm trên một đường thẳng, phân phối của mẫu có hình dạng khá gần với phân phối chuẩn.

Trong ví dụ, trung vị 6 được ghép với phân vị chuẩn tắc 0. Giá trị lớn nhất là 15, nằm phía trên đường tham chiếu. Giá trị này lớn hơn dự kiến nếu xét độ phân tán ở phần giữa của dữ liệu. Hãy kiểm tra bản ghi gốc và xu hướng của các điểm lân cận trước khi coi một giá trị là bất thường. Chỉ dựa vào biểu đồ Q-Q thì không thể khẳng định dữ liệu có phân phối chuẩn.

## Phân vị chuẩn và đường tham chiếu được tính như thế nào?

Với quan sát có hạng i trong n giá trị đã sắp xếp, xác suất dùng để vẽ điểm là `(i − a) / (n + 1 − 2a)`. Tương tự hàm `ppoints` trong R, a bằng 3/8 khi có tối đa 10 quan sát và bằng 1/2 khi có hơn 10 quan sát. Hàm ngược của hàm phân phối tích lũy chuẩn tắc chuyển mỗi xác suất thành hoành độ. Các cách gán xác suất khác có thể làm vị trí các điểm ở đuôi phân phối hơi khác nhau.

Ghép tứ phân vị thứ nhất và thứ ba của mẫu với các phân vị lý thuyết tương ứng rồi kẻ đường thẳng qua hai điểm đó. Trong ví dụ, hai tứ phân vị của mẫu là 4 và 8. Giá trị giữa hai hạng liền kề được tính bằng nội suy tuyến tính. Các giá trị lặp lại vẫn được giữ và có thể tạo thành các bậc nằm ngang. Nếu hai tứ phân vị bằng nhau, biểu đồ sẽ ẩn đường tham chiếu.

## So sánh hai mẫu khác kích thước ra sao?

Dùng cùng đơn vị cho hai mẫu. Mẫu A nằm trên trục ngang, mẫu B trên trục dọc. Mỗi mẫu được sắp xếp tăng dần riêng biệt. Nếu kích thước bằng nhau, hai giá trị nhỏ nhất được ghép với nhau, tiếp đến là hai giá trị nhỏ thứ hai và cứ thế tiếp tục. Nếu kích thước khác nhau, số cặp bằng số quan sát của mẫu nhỏ hơn. Trong mẫu lớn hơn, giá trị nhỏ nhất ứng với 0%, lớn nhất ứng với 100% và các hạng ở giữa được đặt cách đều nhau để nội suy tuyến tính.

Trong ví dụ, cặp thứ hai trong 6 cặp ứng với 20%. Mẫu A cho giá trị 3,6 và mẫu B cho giá trị 4. Điểm này nằm phía trên đường `y = x` vì B lớn hơn A tại đó. Nếu dãy điểm lệch đi nhưng vẫn gần song song với đường này, hai phân phối có thể khác nhau về vị trí. Độ dốc thay đổi có thể cho thấy khác biệt về độ phân tán. Tệp CSV chứa mọi cặp phân vị, kể cả khi các điểm trùng nhau.
