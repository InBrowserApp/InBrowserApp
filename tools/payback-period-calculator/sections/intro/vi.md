## Bao lâu thì thu hồi được vốn đầu tư?

Nhập chi phí đầu tư ban đầu dưới dạng số dương. Nếu khoản tiết kiệm đều đặn, chọn **Số tiền cố định** rồi nhập số tiền tiết kiệm ròng mỗi năm và số năm dự báo. Chọn **Theo từng năm** để dán một cột dòng tiền hằng năm. Ghi chi phí bảo trì dưới dạng số âm và nhập 0 vào dòng của năm không có dòng tiền. Dùng cùng một đơn vị tiền tệ cho mọi khoản.

## Thời gian hoàn vốn giản đơn và có chiết khấu

Giả sử một chiếc máy có giá 10.000 và giúp tiết kiệm 4.000 mỗi năm sau khi trừ chi phí vận hành. Sau hai năm, số vốn chưa thu hồi là 2.000. Lấy 2.000 chia cho 4.000 được nửa năm, nên thời gian hoàn vốn giản đơn là **2,5 năm**.

Thời gian hoàn vốn có chiết khấu tính đến giá trị thời gian của tiền. Chia dòng tiền mỗi năm cho `(1 + r)^t`, trong đó `r` là tỷ lệ chiết khấu hằng năm ở dạng thập phân và `t` là số thứ tự của năm. Với tỷ lệ 10%, tổng giá trị hiện tại của các khoản tiết kiệm trong ba năm đầu là khoảng 9.947,41. Thời gian hoàn vốn là khoảng **3,02 năm**. Với tỷ lệ 0%, hai phương pháp cho cùng kết quả.

## Cách đọc số dư từng năm

Năm 0 thể hiện khoản chi ban đầu. Số dư mỗi năm bằng số dư năm trước cộng với dòng tiền năm đó theo giá trị gốc hoặc giá trị đã chiết khấu. Công cụ tìm năm đầu tiên mà số dư trước khi làm tròn đạt 0 hoặc chuyển sang dương. Phần lẻ của năm được ước tính với giả định dòng tiền năm đó phân bổ đều trong năm. Nếu chỉ nhận tiền vào cuối năm, hãy lấy thời điểm cuối năm đầu tiên có số dư không âm.

Dự án có thể hoàn vốn sau khi kỳ dự báo kết thúc. Các khoản chi sau đó cũng có thể khiến số dư âm trở lại. Thời gian hoàn vốn không phản ánh dòng tiền sau khi thu hồi vốn. Dùng [Công cụ tính giá trị hiện tại ròng (NPV)](/tools/npv-calculator/) để so sánh giá trị trong toàn kỳ dự báo hoặc [Máy tính tỷ suất hoàn vốn nội bộ](/tools/irr-calculator/) để ước tính tỷ suất sinh lời.
