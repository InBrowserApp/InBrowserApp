## Xuất dữ liệu Apple Health sang CSV

1. Trên iPhone, mở Sức khỏe, chạm ảnh đại diện hoặc chữ viết tắt và chọn “Xuất tất cả dữ liệu sức khỏe”. Lưu tệp ZIP.
2. Giải nén và mở `export.xml` trong thư mục Apple Health. Không dùng `export_cda.xml` và các tệp tuyến đường.
3. Xem trước bản ghi, chọn mọi loại hoặc một loại như `StepCount` hay `HeartRate`, rồi tải CSV. Với lịch sử lớn, giữ thẻ mở trong khi trình duyệt đọc tệp.

## Mỗi dòng chứa gì?

Mỗi `Record` cấp cao nhất tạo một dòng gồm loại HealthKit đầy đủ, giá trị, đơn vị, ngày bắt đầu và kết thúc, ngày tạo, tên và phiên bản nguồn nếu có. Dấu thời gian gốc giữ độ lệch múi giờ. Ví dụ bản ghi `HKQuantityTypeIdentifierStepCount` có giá trị `240` và đơn vị `count` thể hiện 240 bước trong khoảng thời gian được ghi. Giá trị phân loại như giai đoạn ngủ có thể là văn bản không có đơn vị.

CSV nhóm dòng theo loại và giữ thứ tự gốc trong từng loại. Tệp bỏ siêu dữ liệu lồng nhau, tóm tắt bài tập, vòng hoạt động, tuyến đường, tài liệu lâm sàng và hồ sơ cá nhân. Hãy giữ riêng tư tệp tải xuống.

## Vì sao tổng số bước có thể khác ứng dụng Sức khỏe?

iPhone và Apple Watch có thể ghi cùng một lần đi bộ. Công cụ giữ cả hai mẫu mà không xử lý trùng lặp hay ưu tiên nguồn. Lọc theo nguồn và kiểm tra khoảng thời gian trước khi cộng.

CSV UTF-8 dùng dấu phẩy và thêm dấu nháy đơn trước các ô giống công thức bảng tính. Nhập cột ngày dưới dạng văn bản để giữ độ lệch gốc. Dùng [trình chỉnh sửa CSV](/vi/tools/csv-editor/) cho bản trích nhỏ hoặc [chuyển CSV sang Excel](/vi/tools/csv-to-xlsx-converter/) để tạo sổ làm việc.
