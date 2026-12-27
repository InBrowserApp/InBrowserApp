## Đọc biểu đồ Bland–Altman như thế nào?

Dùng hai phương pháp để đo cùng một đại lượng với cùng đơn vị. Dán mỗi cặp số đo trên một dòng, ghi kết quả của phương pháp A trước. Các cặp phải độc lập với nhau. Trục ngang biểu thị trung bình của từng cặp. Trục dọc biểu thị hiệu có dấu. Nếu `A − B` dương thì A cho số đo lớn hơn.

Cặp đầu tiên trong ví dụ là 21 và 20, tương ứng với điểm có trung bình 20,5 và hiệu 1. Khi chuyển sang `B − A`, hiệu đổi thành −1 còn trung bình không đổi. Tệp CSV giữ số dòng của dữ liệu đầu vào để bạn tra lại số đo gốc của từng điểm.

## Tính giới hạn đồng thuận 95% như thế nào?

Độ chệch là trung bình của các hiệu. Tính phương sai mẫu của các hiệu với mẫu số `n − 1` rồi lấy căn bậc hai để được độ lệch chuẩn mẫu. Lấy độ chệch trừ đi 1,96 lần độ lệch chuẩn này để tìm giới hạn dưới, cộng thêm cùng lượng đó để tìm giới hạn trên.

Với 10 cặp trong ví dụ, độ chệch là 1 và độ lệch chuẩn là 2. Giới hạn dưới là −2,92 và giới hạn trên là 4,92. Cặp cuối có hiệu 6, vượt giới hạn trên. Hãy kiểm tra số đo gốc và cách đo trước khi quyết định loại một cặp dữ liệu.

## Hai phương pháp đo có thể thay thế nhau không?

Ngay cả khi các số đo có tương quan cao, chúng vẫn có thể chênh nhau một lượng cố định. Trước khi xem biểu đồ, hãy xác định khoảng chênh lệch chấp nhận được cho mục đích sử dụng rồi đối chiếu với cả hai giới hạn. Độ chệch nhỏ có thể che khuất chênh lệch lớn ở từng cặp.

Nếu các hiệu có phân phối gần chuẩn và trung bình cùng độ phân tán của chúng ổn định trên toàn dải đo, ước tính khoảng 95% các hiệu riêng lẻ sẽ nằm giữa hai giới hạn này. Giới hạn đồng thuận khác với khoảng tin cậy của độ chệch. Ước lượng từ mẫu nhỏ có thể thiếu chính xác. Nếu các điểm tạo thành một dải nghiêng hoặc xòe rộng như hình quạt, cần xem xét kỹ hơn. Khi đo lặp lại trên cùng một đối tượng, cần dùng phương pháp phân tích có tính đến sự phụ thuộc giữa các lần đo.
