## Tìm ô lưới Maidenhead

Nhập vĩ độ trước, kinh độ sau bằng độ thập phân. Ví dụ, `41.7148, -72.727` cho mã sáu ký tự `FN31pr`. Khi dùng dấu phẩy thập phân, ngăn cách tọa độ bằng dấu chấm phẩy, như `41,7148; -72,727`. Chuyển đổi độ, phút, giây bằng [công cụ đổi vĩ độ và kinh độ](../dms-coordinate-converter/).

Người chơi vô tuyến điện nghiệp dư dùng mã định vị Maidenhead, còn gọi là mã QTH, để trao đổi vị trí gần đúng khi liên lạc và ghi nhật ký thi đấu. Mã biểu thị một vùng. Nhập `fn31PR` sẽ trả về tâm vùng, khoảng `41.7291667, -72.7083333`. Không thể khôi phục tọa độ ban đầu của đài từ mã này.

## Mã định vị chính xác đến mức nào?

Mỗi cặp mã hóa kinh độ trước, vĩ độ sau. Càng nhiều cặp, vùng càng nhỏ và vị trí càng chính xác. Hãy chọn độ chính xác theo yêu cầu của người liên lạc hoặc quy tắc cuộc thi.

- `FN` là vùng rộng 20° kinh độ và 10° vĩ độ.
- `FN31` là ô lưới rộng 2° × 1°.
- `FN31pr` là ô con rộng 5 × 2,5 phút cung.
- `FN31pr21` là ô mở rộng rộng 30 × 15 giây cung.

Chiều rộng tính bằng km giảm dần về phía hai cực. Điểm trên ranh giới nội bộ thuộc ô phía bắc hoặc phía đông. Hai giới hạn ngoài +90° và +180° dùng hàng và cột cuối cùng.

## Khoảng cách và phương vị giữa các ô

Nhập mã thứ hai để ước tính khoảng cách ngắn nhất trên bề mặt ellipsoid WGS 84. Phương vị ban đầu được đo theo chiều kim đồng hồ từ hướng bắc thực tại tâm ô đầu tiên. Cả hai đầu đều dùng tâm ô ngay cả khi bạn nhập tọa độ, nên thay đổi độ dài mã có thể thay đổi kết quả ước tính.

Khoảng cách này không mô phỏng sự truyền sóng vô tuyến. Nếu biết vị trí các đài, hãy dùng [khoảng cách giữa các tọa độ GPS](../latitude-longitude-distance-calculator/). Mọi phép tính chạy trên thiết bị và không yêu cầu vị trí của bạn.
