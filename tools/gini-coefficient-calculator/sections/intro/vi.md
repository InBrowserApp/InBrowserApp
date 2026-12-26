## Tính hệ số Gini từ danh sách giá trị như thế nào?

Nhập từng quan sát không âm một lần, kể cả các quan sát bằng 0. Nếu bảng tính đã đếm số lần xuất hiện của từng giá trị, hãy chọn Giá trị và tần số. Ví dụ, `10;2` có nghĩa là có hai quan sát, mỗi quan sát có giá trị 10. Tần số 0 không làm tăng số quan sát. Hãy nhập giá trị của một quan sát, không dùng tổng của nhóm.

Ví dụ gồm năm giá trị 0, 10, 10, 20 và 60, tổng cộng là 100. Hệ số Gini trên thang 0–1 là 0,52 và chỉ số Gini trên thang 0–100 là 52. Nhân mọi giá trị với cùng một số dương không làm thay đổi hai kết quả này.

## Đọc đường cong Lorenz và tỷ trọng theo nhóm thập phân vị ra sao?

Trục ngang thể hiện tỷ lệ quan sát tích lũy khi xếp các giá trị từ thấp đến cao. Trục dọc cho biết các quan sát đó chiếm bao nhiêu phần trong tổng giá trị. Trong ví dụ, nhóm 40% thấp nhất chiếm 10% tổng giá trị, còn nhóm 20% cao nhất chiếm 60%. Đường cong càng cách xa đường chéo về phía dưới thì mức độ tập trung càng cao.

Mỗi nhóm thập phân vị gồm một phần mười số quan sát. Với năm quan sát, mốc 50% nằm giữa quan sát thứ ba. Vì vậy, nửa dưới được tính thêm một nửa giá trị thứ ba và chiếm 15% tổng giá trị. Tệp CSV chứa tọa độ đường cong, bắt đầu từ gốc tọa độ rồi đến một điểm cho mỗi giá trị phân biệt.

## Vì sao hệ số Gini nhỏ hơn 1 khi một người nắm giữ tất cả?

Công cụ dùng công thức cho tổng thể, lấy 1 trừ đi hai lần diện tích dưới đường cong Lorenz. Với n quan sát có trọng số bằng nhau, giá trị lớn nhất là `(n − 1) / n`. Nếu bốn trong năm quan sát bằng 0 và một quan sát dương, kết quả là 0,8. Công cụ không áp dụng hiệu chỉnh mẫu nhỏ.

Nếu mọi giá trị đều dương và bằng nhau, hệ số bằng 0. Nếu tất cả đều bằng 0 thì tỷ trọng không xác định. Phép tính này không áp dụng cho giá trị âm. Cộng cùng một hằng số vào mọi giá trị để loại bỏ số âm sẽ làm thay đổi kết quả. Khi so sánh thu nhập, hãy dùng cùng kỳ thống kê, cùng tổng thể và cùng định nghĩa thu nhập.
