## Cách tạo biểu đồ Gantt từ bảng tính

Sắp xếp ba cột theo thứ tự tên công việc, ngày bắt đầu và ngày kết thúc. Thêm cột thứ tư nếu bạn theo dõi tiến độ. Đặt định dạng `YYYY-MM-DD` cho cả hai cột ngày. Sao chép các hàng dữ liệu, bỏ qua hàng tiêu đề rồi dán vào **Danh sách công việc**. Bạn cũng có thể nhập từng hàng và dùng dấu phẩy để phân cách các cột. Nếu tên công việc chứa dấu phẩy, hãy đặt tên đó trong dấu ngoặc kép.

Ví dụ, `Thiết kế,2026-05-06,2026-05-12,80` tạo một thanh kéo dài bảy ngày với 80% công việc đã hoàn thành. Trong kế hoạch mẫu, công việc phát triển bắt đầu vào ngày 9 tháng 5 nên trùng với công việc thiết kế trong bốn ngày. Việc ra mắt chỉ mất một ngày vì ngày bắt đầu và ngày kết thúc đều là ngày 21 tháng 5.

## Cách đọc lịch trình

Mỗi hàng tương ứng với một công việc. Thời gian chạy từ trái sang phải. Thanh ngang thể hiện thời gian dự kiến, tính cả ngày bắt đầu và ngày kết thúc. Phần màu đậm hơn cho biết khối lượng đã hoàn thành. Nếu chưa rõ tiến độ, hãy để trống. Nếu công việc chưa bắt đầu, hãy nhập 0.

Các công việc giữ nguyên thứ tự nhập. Lịch trình tính cả cuối tuần và ngày lễ. Dùng [Máy tính ngày làm việc](/tools/business-days-calculator/) để tính riêng số ngày làm việc. Khi bạn đổi ngày, chỉ hàng đó thay đổi. Nếu các công việc phụ thuộc vào nhau, hãy thử tạo biểu đồ Gantt trong [Trình xem trước Mermaid](/tools/mermaid-previewer/).

## Chia sẻ kế hoạch dự án

Dùng PNG cho trang trình chiếu hoặc dán ảnh đã sao chép vào báo cáo. SVG vẫn sắc nét khi thay đổi kích thước để in. Cả hai định dạng đều chứa tiêu đề, tên công việc và ngày tháng. Hãy kiểm tra thông tin nhạy cảm trước khi chia sẻ. Biểu đồ được tạo ngay trong trình duyệt trên thiết bị của bạn.

Với dự án lớn, hãy chia kế hoạch thành các giai đoạn, mỗi giai đoạn tối đa 50 công việc và 366 ngày theo lịch. Bạn có thể chuẩn bị các hàng dữ liệu trong [Trình chỉnh sửa CSV](/tools/csv-editor/).
