## Bạn có thể tăng hoặc giảm bao nhiêu điểm Elo sau một ván?

Nhập điểm Elo trước ván đấu và chọn hệ số K cho từng kỳ thủ. Đọc theo hàng ứng với kết quả A thắng, hòa hoặc B thắng. Mỗi ô hiển thị điểm Elo mới và số điểm tăng hoặc giảm. Đổi chỗ hai kỳ thủ để xem cùng một ván đấu từ phía đối thủ.

Ví dụ, nếu A có 1600 điểm và B có 1400 điểm, điểm kỳ vọng của A là khoảng **75,97%**. Khi cả hai cùng có hệ số K bằng 20, A được cộng **4,81** điểm nếu thắng, bị trừ **5,19** điểm nếu hòa hoặc bị trừ **15,19** điểm nếu thua. Khi hệ số K bằng nhau, B mất đúng số điểm A được cộng và ngược lại.

## Điểm kỳ vọng và công thức Elo

Gọi điểm Elo của hai kỳ thủ là A và B. Điểm kỳ vọng của A là `E = 1 / (1 + 10^((B − A) / 400))` và của B là `1 − E`. Khi hai kỳ thủ có cùng điểm Elo, điểm kỳ vọng của mỗi người là nửa điểm. Nếu ván đấu có thể kết thúc với tỷ số hòa, điểm kỳ vọng bao gồm cả một nửa xác suất hòa nên không thể suy ra xác suất thắng chỉ từ giá trị này.

Thắng được 1 điểm, hòa được 0,5 điểm và thua được 0 điểm. Mức thay đổi điểm Elo là `K × (score − E)`, trong đó score là số điểm thực tế của ván đấu. Cộng mức thay đổi này vào điểm Elo ban đầu. Với cùng một kết quả, K càng lớn thì điểm Elo thay đổi càng nhiều. Nếu hai hệ số K khác nhau, số điểm một bên được cộng có thể khác số điểm bên kia bị trừ.

## Nên dùng hệ số K nào?

Hãy dùng giá trị do câu lạc bộ hoặc giải đấu quy định. Ví dụ này dùng 20. Công cụ áp dụng thang 400 điểm và không giới hạn mức chênh lệch Elo giữa hai kỳ thủ. Sau khi tính, kết quả hiển thị được làm tròn đến hai chữ số thập phân. Mức thay đổi rất nhỏ có thể được làm tròn thành 0.

Cách tính điểm cờ vua chính thức có thể dùng bảng tra điểm, áp dụng mức trần và cập nhật theo từng kỳ tính điểm. Một số nền tảng trực tuyến dùng Glicko hoặc các hệ thống khác. Khi tổ chức giải ở câu lạc bộ, bạn cũng có thể [lập lịch thi đấu](../tournament-bracket-scheduler/) và dùng [đồng hồ cờ vua trực tuyến](../online-chess-clock/).
