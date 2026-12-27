## Cách vẽ biểu đồ violin từ bảng tính

Đặt mỗi nhóm vào một cột riêng. Ví dụ, để so sánh thời gian giao hàng trên ba tuyến, hãy dùng một cột cho mỗi tuyến và tính tất cả theo phút. Các quan sát trên cùng một hàng không cần ghép cặp. Với nhóm có ít dữ liệu hơn, để trống các ô còn lại nhưng giữ dấu phân cách. Ô trống được bỏ qua, còn số 0 vẫn được tính là một quan sát.

Dán các cột dữ liệu và bật tùy chọn tên nhóm nếu có hàng tiêu đề. Dùng dấu thập phân phù hợp với ngôn ngữ của trang. Với CSV phân cách bằng dấu phẩy, hãy chọn rõ tùy chọn Dấu phẩy. Nếu số dùng dấu phẩy thập phân, hãy phân cách các cột bằng tab hoặc dấu chấm phẩy.

## Đọc hình dạng biểu đồ như thế nào?

Hai bên của mỗi hình violin là hai bản đối xứng của đường cong mật độ ước lượng đã làm mượt. Phần càng rộng thì các giá trị càng tập trung quanh mức đó. Tất cả các nhóm dùng chung thang đo trên trục dọc. Mỗi đường cong được điều chỉnh riêng để có cùng độ rộng tại đỉnh mật độ. Hãy xem số bên dưới mỗi nhóm để so sánh cỡ mẫu.

Chấm trắng là trung vị. Thanh đậm kéo dài từ tứ phân vị thứ nhất đến tứ phân vị thứ ba. Tương tự [công cụ vẽ biểu đồ hộp](../box-plot-maker/), công cụ tính các tứ phân vị bằng phép nội suy tuyến tính giữa các giá trị đã sắp xếp. Với 1, 2, 3 và 4, trung vị là 2,5, còn tứ phân vị thứ nhất và thứ ba lần lượt là 1,75 và 3,25.

## Nên chọn mức làm mượt nào?

Biểu đồ dùng nhân Gauss cho từng quan sát để ước lượng mật độ. Theo mặc định, băng thông được tính riêng cho từng cột theo quy tắc Scott bằng cách lấy độ lệch chuẩn mẫu chia cho căn bậc năm của cỡ mẫu trong cột đó. Đường cong chỉ trải từ giá trị nhỏ nhất đến giá trị lớn nhất quan sát được.

Thử đặt băng thông bằng 0,5 lần mức mặc định để xem chi tiết hơn hoặc 2 lần để làm mượt những gợn nhỏ. Một đỉnh biến mất khi điều chỉnh nhẹ có thể là kết quả của việc làm mượt. Với mẫu nhỏ, hãy bật Hiện từng quan sát để kiểm tra. Nếu mọi giá trị trong nhóm đều bằng nhau, biểu đồ chỉ hiển thị một điểm.
