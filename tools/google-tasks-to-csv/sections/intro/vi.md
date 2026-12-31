## Xuất Google Tasks sang Excel hoặc Google Trang tính

Trong [Google Takeout](https://takeout.google.com/), hãy bỏ chọn tất cả sản phẩm, chọn Google Tasks rồi tạo bản xuất. Tải tệp lưu trữ xuống và giải nén, sau đó mở tệp `Tasks.json` trong thư mục Tasks trên trang này. Kiểm tra bản xem trước rồi tải CSV xuống. Quá trình chuyển đổi diễn ra trong trình duyệt và không cần truy cập vào Tài khoản Google của bạn.

## Danh sách và việc phụ hiển thị trong bảng như thế nào?

Mỗi việc cần làm nằm trên một hàng riêng theo thứ tự trong tệp. Ví dụ, nếu “Đặt phòng họp” là việc phụ của “Lên kế hoạch tổ chức hội thảo”, cả hai đều xuất hiện trong bảng tính. Trên hàng của việc phụ, cột `Parent task` sẽ ghi “Lên kế hoạch tổ chức hội thảo”. Công cụ chỉ đối chiếu ID của việc chính trong cùng danh sách. Nếu không tìm thấy việc chính hoặc có nhiều việc trùng ID, ô tên việc chính sẽ để trống nhưng ID của việc chính vẫn được xuất.

Tệp CSV dùng tiêu đề cột bằng tiếng Anh và giữ nguyên các mã trạng thái như `needsAction` và `completed`. Tệp bao gồm cả những việc đã hoàn thành và giữ lại các mục đã xóa hoặc đã ẩn nếu có trong dữ liệu gốc. Hãy lọc các cột `Deleted` và `Hidden` để loại những mục đó. Công cụ bỏ qua các mục không có cả tiêu đề, ghi chú lẫn ID.

## Hạn chót và thời gian dự kiến bắt đầu

Hạn chót và thời gian dự kiến bắt đầu có thể khác nhau nên tệp CSV lưu riêng hai giá trị này trong các cột `Due` và `Scheduled start`. Công cụ ưu tiên thời gian bắt đầu được đánh dấu là hiện tại. Nếu không có dấu này, công cụ dùng thời gian bắt đầu hợp lệ đầu tiên tìm thấy. Các chuỗi ngày giờ giữ nguyên múi giờ gốc. Tệp chỉ phản ánh dữ liệu tại thời điểm xuất và không tạo lại lời nhắc định kỳ.

Hãy nhập CSV với bảng mã UTF-8 và đặt các cột ID và ngày tháng ở định dạng văn bản để tránh bị tự động thay đổi. Những giá trị có thể bị hiểu là công thức sẽ được thêm dấu nháy đơn ở đầu. Trước khi chia sẻ, hãy kiểm tra ghi chú riêng tư trong [Trình chỉnh sửa CSV](/vi/tools/csv-editor/) hoặc [chuyển CSV sang XLSX](/vi/tools/csv-to-xlsx-converter/) để tạo sổ làm việc Excel.
