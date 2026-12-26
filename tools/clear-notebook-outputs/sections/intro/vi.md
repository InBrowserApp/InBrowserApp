## Cách xóa mọi đầu ra trong Jupyter notebook

Chọn tệp `.ipynb` UTF-8 ở định dạng notebook 4. Tải bản sao đã làm sạch và mở trong JupyterLab hoặc VS Code. Tệp gốc không thay đổi. Bạn cũng có thể kiểm tra bản sao bằng [trình xem notebook](../notebook-viewer/).

Ví dụ, nếu một ô in nhật ký và hiển thị biểu đồ, cả hai đầu ra đều biến mất nhưng mã tạo ra chúng vẫn còn. Chạy lại ô trong môi trường phù hợp để tạo lại kết quả. Xóa biểu đồ nhúng lớn có thể giảm kích thước notebook và giúp việc xem thay đổi mã trong Git dễ hơn.

## Điều gì thay đổi trong tệp?

Mỗi ô mã có danh sách `outputs` rỗng và `execution_count` là null. Điều này xóa kết quả đã lưu, kể cả truy vết lỗi trong ô thu gọn. Công cụ cũng xóa `metadata.widgets` khỏi notebook để dữ liệu widget tương tác đã lưu không đi theo bản sao.

Thứ tự ô, ID, văn bản nguồn, tệp đính kèm và siêu dữ liệu khác được giữ nguyên. Kiểm tra bí mật và thông tin cá nhân trước khi chia sẻ. Xóa đầu ra không xóa lịch sử Git. Nếu cần báo cáo vẫn hiển thị biểu đồ, hãy [xuất notebook gốc sang PDF](../ipynb-to-pdf-converter/).
