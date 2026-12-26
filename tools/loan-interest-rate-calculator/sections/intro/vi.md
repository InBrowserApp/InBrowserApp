## Cách tính lãi suất từ khoản trả hàng tháng

Người bán có thể báo khoản trả hàng tháng mà không cho biết lãi suất. Nhập số tiền vay sau khi trừ tiền trả trước, phần mỗi kỳ trả dành cho gốc và lãi, cùng số kỳ trả. Với khoản vay bốn năm, nhập 48 tháng.

Ví dụ, vay 8,000 và trả 200 mỗi tháng trong 48 tháng nghĩa là trả tổng cộng 9,600, trong đó có 1,600 tiền lãi. Lãi suất tháng ước tính là 0.7701%, lãi suất danh nghĩa hàng năm là 9.2418% và lãi suất hiệu dụng hàng năm là 9.6435%. Lấy tổng lãi chia cho khoản vay ban đầu rồi chia cho bốn chỉ được 5% vì cách đó bỏ qua dư nợ giảm dần.

## Cách tính hoạt động

Công cụ tìm lãi suất tháng `r` sao cho giá trị hiện tại của tất cả khoản trả bằng số tiền vay. Với khoản trả `M` và `n` tháng, phương trình là `P = M × (1 − (1 + r)^(-n)) / r`, trong đó `P` là số tiền vay. Khi tổng tiền trả đúng bằng tiền gốc, lãi suất bằng không.

Lãi suất danh nghĩa hàng năm là `12 × r`. Lãi suất hiệu dụng hàng năm là `(1 + r)^12 − 1`, có tính lãi kép hàng tháng. Với ví dụ trên, công thức bảng tính `=RATE(48,-200,8000)` trả về lãi suất tháng.

## Vì sao lãi suất của bên cho vay có thể khác?

Ước tính này giả định lãi suất cố định và các khoản trả đều hàng tháng bắt đầu một tháng sau khi vay. Làm tròn khoản trả đến hai chữ số thập phân có thể làm kết quả thay đổi nhẹ. Khoản trả cuối lớn hơn, kỳ trả trước hoặc thời gian hoãn trả đều làm thay đổi phép tính. Nếu tổng tiền trả thấp hơn số tiền vay, không có lãi suất không âm phù hợp với lịch trả này.

Lãi suất phần trăm hàng năm (APR) được công bố có thể bao gồm các chi phí vay khác theo quy định địa phương. Dùng [công cụ so sánh khoản vay](../loan-comparison-calculator/) để so sánh phí ban đầu hoặc [công cụ tính lịch trả nợ](../loan-amortization-calculator/) để xem dư nợ giảm hàng tháng.
