## Thời gian hoạt động 99,9% cho phép ngừng bao lâu?

Thỏa thuận mức dịch vụ (SLA) có thể cam kết tính khả dụng 99,9%. Với dịch vụ hoạt động liên tục, 0,1% thời gian đo được dành cho sự cố. Trong 30 ngày, giới hạn là **43 phút 12 giây**. Trong 31 ngày là **44 phút 38,4 giây**. Hãy dùng số ngày trong thỏa thuận, kể cả 366 ngày của năm nhuận.

## Kiểm tra sự cố so với mục tiêu

Chọn giá trị có sẵn hoặc nhập tỷ lệ phần trăm, rồi nhập số ngày. Để kiểm tra tỷ lệ hoạt động thực tế, hãy cộng số phút dịch vụ không khả dụng trong kỳ. Chỉ tính một lần các sự cố trùng thời gian. Ví dụ, ngừng 45 phút trong 30 ngày cho tỷ lệ hoạt động khoảng 99,89583%, **vượt 1 phút 48 giây** so với thời gian ngừng cho phép ở mục tiêu 99,9%.

- Thời gian ngừng cho phép (phút) = số ngày × 1.440 × (1 − tỷ lệ mục tiêu / 100).
- Tỷ lệ hoạt động thực tế (%) = 100 × (1 − số phút ngừng / tổng số phút).

Dùng [máy tính thời gian](../time-adder/) để cộng thời lượng sự cố. Chia số giây cho 60 để đổi sang phút. Để trống thời gian ngừng nếu chỉ muốn so sánh mục tiêu mà không ghi nhận sự cố.

## Thời gian nào được tính là ngừng hoạt động?

Phép tính giả định dịch vụ hoạt động 24 giờ mỗi ngày, 7 ngày mỗi tuần. Hãy kiểm tra cách nhà cung cấp xử lý bảo trì theo kế hoạch, sự cố một phần và các khoảng thời gian được loại trừ. Thỏa thuận dựa trên yêu cầu thành công cần số lượng yêu cầu. Với hạn hỗ trợ chỉ tính trong giờ làm việc, hãy dùng [máy tính giờ làm việc](../business-hours-calculator/).
