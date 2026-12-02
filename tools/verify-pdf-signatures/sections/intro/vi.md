## Cách kiểm tra chữ ký số trong PDF

Chọn tệp PDF bạn nhận được, chẳng hạn như hợp đồng, hóa đơn hoặc báo cáo. Công cụ tự động kiểm tra và hiển thị kết quả cho từng chữ ký số hoặc dấu thời gian tài liệu được nhúng. Tệp PDF được xử lý trong trình duyệt. Chọn **Thử với PDF đã ký** để xem kết quả của một chữ ký sử dụng chứng thư số.

## Hiểu kết quả kiểm tra tính toàn vẹn

**Nội dung đã ký còn nguyên vẹn** cho biết chữ ký số khớp với nội dung của bản PDF hiện tại. **Có thay đổi sau khi ký** cho biết chữ ký khớp với phiên bản đã ký trước đó và tệp chứa dữ liệu được thêm sau. Một chữ ký khác, bản cập nhật biểu mẫu hoặc thông tin xác minh bổ sung đều có thể tạo ra phiên bản mới. Hãy xem kết quả của từng chữ ký nếu tài liệu được ký nhiều lần.

**Chữ ký không khớp** nghĩa là các byte đã ký hoặc dữ liệu chữ ký không vượt qua kiểm tra tính toàn vẹn. Chữ ký không được hỗ trợ hoặc thiếu dữ liệu xác minh sẽ có kết quả riêng. Nếu thấy **Không tìm thấy chữ ký số**, tệp vẫn có thể chứa ảnh chữ ký hiển thị hoặc trường ký tên bỏ trống.

## Xem chứng thư số và dấu vân tay

Mở **Chi tiết chữ ký** để xem chủ thể, đơn vị cấp, thời hạn hiệu lực và dấu vân tay SHA-256 của chứng thư số nếu có. Thông tin này lấy từ chứng thư số nhúng trong tệp đã ký. Để xác định chủ thể, hãy đối chiếu với chứng thư số từ nguồn đáng tin cậy. Kiểm tra trạng thái thu hồi riêng theo quy trình xác minh chứng thư của tổ chức bạn. Thời điểm ký ghi trong PDF có thể lấy từ đồng hồ của thiết bị người ký.

## Có thể kiểm tra những định dạng chữ ký PDF nào?

Công cụ kiểm tra chữ ký rời CMS hoặc PKCS#7, chữ ký PAdES dùng `ETSI.CAdES.detached` và dấu thời gian tài liệu RFC 3161. Dấu thời gian tài liệu gắn một phiên bản PDF với thời điểm do dịch vụ cấp dấu thời gian ghi nhận. Độ tin cậy và trạng thái thu hồi của chứng thư số cần được xác minh riêng.
