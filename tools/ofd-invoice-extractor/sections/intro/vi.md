## Cách trích xuất dữ liệu từ hóa đơn OFD

Chọn hoặc thả hóa đơn thuế giá trị gia tăng (GTGT) của Trung Quốc ở định dạng `.ofd`. Trình duyệt đọc dữ liệu có cấu trúc trong tệp và hiển thị chi tiết hóa đơn. Chọn **Sao chép chi tiết** để dán các nhãn và giá trị đang hiển thị vào ứng dụng khác. Chọn **Tải JSON xuống** để lưu tệp dùng cho tập lệnh hoặc hệ thống khác. Hóa đơn vẫn ở trên thiết bị của bạn.

## Có thể trích xuất những trường nào?

Kết quả có thể bao gồm số hóa đơn, mã hóa đơn, ngày lập, tên và mã số thuế của bên mua và bên bán, số tiền trước thuế, tiền thuế và tổng tiền đã gồm thuế. Công cụ hiển thị các trường có sẵn trong hóa đơn. JSON lưu các giá trị dưới dạng văn bản để giữ các số 0 ở đầu số hóa đơn và các chữ số thập phân của số tiền.

## Có thể dùng những hóa đơn OFD nào?

Dùng hóa đơn thuế GTGT gốc của Trung Quốc có tệp OFD chứa XML hóa đơn nhúng hoặc thẻ có cấu trúc trỏ đến phần văn bản của hóa đơn. Công cụ chỉ trích xuất được dữ liệu khi có các trường đó. Tệp chỉ chứa hình ảnh không có dữ liệu phù hợp. Một số hóa đơn hoàn toàn kỹ thuật số được cung cấp dưới dạng tệp XML riêng. Công cụ này mở tệp OFD để trích xuất thông tin chung trên hóa đơn. Việc xác minh chữ ký điện tử và đọc từng dòng hàng hóa, dịch vụ nằm ngoài phạm vi trích xuất.

Dùng [Trình xem OFD](../ofd-viewer/) để đọc hóa đơn theo bố cục trên trang, hoặc [chuyển OFD sang PDF](../ofd-to-pdf-converter/) để chia sẻ bản có bố cục cố định.
