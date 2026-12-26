## Khi nào dùng kiểm định t cặp

Dùng kiểm định t cặp để so sánh hai điểm của cùng một học sinh, số đo của hai thiết bị trên cùng các đối tượng hoặc số đo từ các cặp được ghép có chủ đích. Mỗi dòng phải chỉ cùng một cặp. Sắp xếp riêng từng cột sẽ phá vỡ mối liên hệ đó. Với các nhóm không liên quan, dùng [kiểm định t hai mẫu độc lập](../two-sample-t-test-calculator/).

Dán hai cột số không có tiêu đề. Mỗi dòng gồm giá trị trước rồi đến giá trị sau. Nếu thiếu một số đo, hãy kiểm tra dữ liệu gốc. Không bao giờ dồn các giá trị còn lại lên để lấp chỗ trống. Kiểm định chỉ dùng các cặp đầy đủ.

## Ví dụ điểm trước và sau

Trong ví dụ, điểm đầu tiên thay đổi từ 68 lên 72, chênh lệch +4. Tám chênh lệch là 4, 2, −1, 5, 3, 1, 2 và 0. Mức tăng trung bình là 2 điểm, với khoảng tin cậy 95% từ khoảng 0.33 đến 3.67 điểm.

Kiểm định cho `t = 2.828` với 7 bậc tự do và giá trị p hai phía khoảng 0.0255. Đảo hai cột sẽ đổi dấu chênh lệch trung bình và thống kê t. Khoảng trở thành khoảng −3.67 đến −0.33 và giá trị p không đổi.

## Công thức và diễn giải

Ở mỗi dòng, lấy số đo thứ hai trừ số đo thứ nhất. Gọi `n` là số cặp, `d` là trung bình các chênh lệch và `s` là độ lệch chuẩn mẫu của chúng. Sai số chuẩn là `s / √n`. Chia chênh lệch trung bình cho sai số chuẩn để được `t`. Khoảng 95% trải rộng về hai phía của trung bình một khoảng bằng giá trị t tới hạn nhân với sai số chuẩn, dùng `n − 1` bậc tự do.

Kiểm định giả định các cặp độc lập với nhau. Với mẫu nhỏ, hãy kiểm tra rằng **các chênh lệch** có phân phối gần chuẩn và không có ngoại lệ quá lớn. Nếu mọi chênh lệch bằng nhau, sai số chuẩn bằng không và không thể tính kiểm định.

Theo các giả định này và khi chênh lệch trung bình của tổng thể bằng không, giá trị p là xác suất thu được thống kê t cách không ít nhất bằng mức quan sát theo một trong hai hướng. Dùng thay đổi ước tính và [khoảng tin cậy](../confidence-interval-calculator/) của nó để đánh giá độ lớn và độ bất định của hiệu ứng. Chỉ một giá trị p nhỏ không thể xác lập quan hệ nhân quả.
