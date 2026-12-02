## Chuyển PLY sang STL hoặc OBJ

Chọn **Mở tệp PLY** hoặc thả tệp `.ply` dạng ASCII hay nhị phân vào trình chuyển đổi. Chọn STL hoặc OBJ trong mục **Định dạng đầu ra**, rồi tải tệp đã chuyển đổi xuống. Chọn **Thử ví dụ** để chuyển đổi một đoạn dốc nhỏ gồm các mặt đa giác. Bạn có thể đổi định dạng đầu ra mà vẫn dùng cùng một tệp. Quá trình chuyển đổi diễn ra ngay trong trình duyệt.

## Chọn định dạng phù hợp với mô hình

Dùng STL cho lưới bề mặt mà bạn muốn mở trong phần mềm cắt lớp. Trình chuyển đổi chia các mặt đa giác thành tam giác và ghi tệp STL nhị phân. Nếu tệp chỉ chứa đám mây điểm, hãy dùng OBJ để giữ các điểm và mở kết quả trong trình xem OBJ hỗ trợ dữ liệu điểm. Để tạo lưới có thể in từ đám mây điểm, hãy dùng công cụ tái tạo bề mặt trước.

## Tỷ lệ, pháp tuyến và màu sắc thay đổi ra sao?

Cả hai định dạng đầu ra đều giữ nguyên các trục và đơn vị tọa độ của tệp gốc. Nếu PLY dùng milimét, hãy chọn milimét khi nhập kết quả vào phần mềm tiếp theo. STL dùng tọa độ có độ chính xác đơn và lưu các mặt cùng pháp tuyến của từng mặt. OBJ chứa hình học bề mặt và các pháp tuyến đỉnh có trong PLY. Các tệp xuất chứa dữ liệu hình học. Để kiểm tra màu sắc, hãy mở tệp gốc trong trình xem. [Trình xem PLY](../ply-viewer/)
