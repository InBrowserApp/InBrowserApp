## Cách tính XIRR theo ngày đầu tư

XIRR đo tỷ suất sinh lời quy năm có tính đến số tiền và thời điểm của từng dòng tiền. Khoản vốn bổ sung vào tháng 7 có ít thời gian sinh lời hơn khoản đầu tư từ tháng 1 cùng năm.

Dán hai cột từ bảng tính, bỏ qua hàng tiêu đề. Cột đầu là ngày, cột sau là số tiền theo cùng một đơn vị tiền tệ. Nhập số âm cho các khoản mua và phí, số dương cho tiền rút và các khoản được phân phối. Nếu vẫn nắm giữ tài sản, hãy thêm giá trị thị trường dưới dạng số dương vào ngày định giá. Bỏ qua cổ tức được tái đầu tư mà không rút khỏi tài khoản.

## Ví dụ có góp thêm vốn

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Tổng vốn đầu tư là 1.500 và giá trị cuối kỳ là 1.650. Khoản lãi 150 bằng 10% số vốn đã đầu tư. XIRR vào khoảng **12,0487%** vì khoản góp vốn thứ hai chỉ được đầu tư trong 184 ngày. Để kiểm tra trong Excel hoặc Google Trang tính, nhập ngày vào A1:A3 và số tiền vào B1:B3 rồi dùng `=XIRR(B1:B3;A1:A3)`. Nếu cài đặt khu vực dùng dấu phẩy để phân cách đối số, hãy thay dấu chấm phẩy bằng dấu phẩy.

## Ngày giao dịch ảnh hưởng thế nào đến kết quả?

XIRR tìm tỷ suất sinh lời năm `r` sao cho tổng các giá trị `amount / (1 + r)^(days / 365)` bằng 0. Trong đó amount là số tiền có dấu và days là số ngày tính từ dòng tiền đầu tiên. Ngày 29 tháng 2 vẫn được tính nhưng mẫu số luôn là 365. Thời gian nắm giữ ngắn có thể dẫn đến tỷ suất sinh lời quy năm rất cao.

Các dòng được sắp xếp theo ngày. Tổng số tiền được tính từ từng giao dịch, còn tỷ suất sinh lời và số ngày được tính dựa trên những ngày có dòng tiền thuần khác 0. Công cụ này áp dụng khi tất cả các ngày chi ròng đều diễn ra trước khi bắt đầu thu ròng. Dòng tiền đổi dấu nhiều lần có thể cho nhiều nghiệm hoặc vô nghiệm.

Nếu khoảng cách giữa các dòng tiền bằng nhau, hãy dùng [Máy tính tỷ suất hoàn vốn nội bộ](/tools/irr-calculator/). Nếu chỉ có giá trị đầu kỳ và cuối kỳ, hãy thử [Máy tính CAGR](/tools/cagr-calculator/). Mọi phép tính đều diễn ra trong trình duyệt của bạn.
