## Mở bộ thẻ Anki trong bảng tính

Chọn **bộ thẻ Anki (.apkg)** để xem trước các phiếu. Tải tệp CSV rồi nhập vào Excel, Google Trang tính hoặc LibreOffice Calc. Chọn bảng mã UTF-8 và dùng dấu phẩy để phân cách các trường. Khi nhập, hãy đặt định dạng cột là văn bản để giữ các số 0 ở đầu và tránh tự động chuyển dữ liệu thành ngày tháng.

Theo mặc định, công cụ trích xuất phần văn bản hiển thị trong HTML, nên `<b>Paris</b>` sẽ trở thành **Paris**. Chọn **Giữ nguyên HTML** để giữ lại các thẻ đánh dấu đã lưu. Cả hai chế độ đều không mở liên kết bên ngoài hay tải hình ảnh xuống.

## Vì sao số hàng có thể ít hơn số thẻ?

Anki lưu thông tin trong các phiếu và tạo thẻ dựa trên mẫu. Ví dụ, từ một phiếu chứa **Paris** và **France**, Anki có thể tạo hai thẻ để bạn luyện tập theo cả hai chiều. Khi xuất ra CSV, phiếu đó vẫn chỉ chiếm một hàng.

Các cột trong tệp CSV được đặt tên là `Field 1`, `Field 2` và tiếp tục theo thứ tự lưu trữ, với `Tags` ở cuối. Hai trường đầu thường tương ứng với mặt trước và mặt sau của thẻ, nhưng kiểu phiếu tùy chỉnh có thể dùng các trường khác. Những hàng có ít trường hơn được bổ sung ô trống. Các nhãn được phân cách bằng dấu cách. Ký hiệu điền vào chỗ trống vẫn được giữ trong văn bản. Công cụ thêm dấu nháy đơn vào đầu những giá trị mà ứng dụng bảng tính có thể hiểu là công thức.

## Tệp CSV chứa những gì?

Công cụ đọc được gói bộ thẻ ở cả định dạng hiện tại và định dạng cũ. Tệp CSV không chứa tệp đa phương tiện, mẫu thẻ, thông tin thẻ thuộc bộ nào hay lịch sử ôn tập. Các trường vẫn có thể chứa tham chiếu đến nội dung đa phương tiện, chẳng hạn như tên tệp âm thanh. Hãy giữ bộ thẻ gốc để dự phòng.

Tệp có dung lượng tối đa 200 MiB, cơ sở dữ liệu sau khi giải nén tối đa 32 MiB và số phiếu tối đa là 50.000. Một phiếu quá lớn hoặc bảng có quá nhiều cột cũng có thể vượt giới hạn. Nếu cần, hãy xuất từng bộ thẻ nhỏ hơn và không kèm tệp đa phương tiện.

Dùng [trình chỉnh sửa CSV](../csv-editor/) để đổi tên cột hoặc [chuyển CSV sang Anki](../csv-to-anki-converter/) để tạo một bộ thẻ hai mặt mới.
