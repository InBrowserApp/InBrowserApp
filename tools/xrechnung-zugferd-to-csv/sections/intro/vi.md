## Gộp hóa đơn XRechnung và ZUGFeRD vào một tệp CSV

Chọn hoặc kéo thả nhiều tệp hóa đơn cùng lúc. Bản xem trước hiển thị mỗi hóa đơn đọc được trên một hàng. Chọn **Tải tệp CSV** để lưu toàn bộ lô, kể cả khi bản xem trước chỉ hiển thị vài hàng đầu tiên. Mở tệp CSV UTF-8 bằng Excel, LibreOffice Calc hoặc Google Sheets. Nếu Excel dồn dữ liệu vào một cột, hãy dùng chức năng nhập tệp, chọn mã hóa UTF-8 và dấu phẩy làm dấu phân cách. Nhập cột số hóa đơn ở dạng văn bản để giữ các số 0 ở đầu.

## Có thể dùng những tệp nào?

XRechnung dùng XML theo chuẩn UBL hoặc CII. Với ZUGFeRD 2.x và Factur-X, hãy chọn bản PDF có nhúng XML hóa đơn hoặc tệp XML đã trích xuất. Nếu bạn chỉ nhận được PDF thông thường hoặc bản quét, hãy xin hóa đơn có cấu trúc từ người gửi. Công cụ liệt kê tên từng tệp bị bỏ qua và lý do. Bạn vẫn có thể tải các hóa đơn đã đọc thành công.

## Đọc số tiền và chứng từ ghi có trong tệp xuất

Tệp CSV gồm tên tệp nguồn, số và ngày lập hóa đơn, nhà cung cấp, loại chứng từ, loại tiền, tổng tiền chưa thuế, thuế GTGT, tổng tiền đã gồm thuế và số tiền còn phải trả. Mỗi số tiền lấy từ trường tương ứng trên hóa đơn. Các ô thiếu số tiền được để trống. Số tiền còn phải trả có thể khác tổng tiền đã gồm thuế do đã trả trước hoặc có điều chỉnh làm tròn. Tệp xuất giữ nguyên loại tiền và dấu của số tiền, kể cả với chứng từ ghi có. Hãy lọc theo loại tiền trước khi tính tổng và kiểm tra loại chứng từ khi đối chiếu chứng từ ghi có.

Tệp được xử lý ngay trong trình duyệt. Hãy giữ hóa đơn gốc để lưu hồ sơ. Dùng [Trình xem hóa đơn điện tử](/vi/tools/e-invoice-viewer/) để xem chi tiết từng dòng và thông tin thanh toán của một hóa đơn.
