## Kiểm tra vùng tràn lề và khổ thành phẩm PDF trước khi in

Mở PDF dùng để in rồi đặt độ tràn lề tối thiểu theo yêu cầu của nhà in. Công cụ kiểm tra cả bốn cạnh của từng trang, đồng thời đối chiếu chiều rộng và chiều cao thành phẩm với trang đầu tiên có thể đo được các khung. Bật **Chỉ hiện trang cần kiểm tra** để tìm những trang khác khổ, thiếu khung in hoặc có cạnh không đủ tràn lề. Chọn một trang để xem số đo và sơ đồ các khung. Tệp PDF được xử lý ngay trong trình duyệt.

## Ý nghĩa của các khung trang PDF

**TrimBox** xác định đường xén và khổ thành phẩm. **BleedBox** là ranh giới ngoài cùng của vùng tràn lề. **MediaBox** bao toàn bộ trang PDF và có thể chứa dấu xén lẫn phần giấy ngoài vùng tràn lề. **CropBox** xác định vùng thường thấy khi mở trang trong trình xem PDF. Khi thiếu TrimBox hoặc BleedBox, PDF dùng CropBox làm mặc định. Nếu cả CropBox cũng vắng mặt thì mặc định là MediaBox. Công cụ ghi rõ những khung dùng giá trị mặc định để bạn nhận biết khung nào đã được thiết lập khi xuất tệp.

## Đọc độ tràn lề ở từng cạnh

Đặt TrimBox A4 210 × 297 mm vào giữa BleedBox 216 × 303 mm sẽ cho độ tràn lề 3 mm ở mỗi cạnh. Dịch một trong hai khung sẽ làm thay đổi độ tràn lề theo từng cạnh dù kích thước hai khung vẫn giữ nguyên. So sánh số đo ở mỗi cạnh với yêu cầu của nhà in. Sơ đồ cho biết vị trí và kích thước của các khung. Mở PDF gốc để xác nhận hình ảnh hoặc màu nền có kéo dài vào vùng tràn lề ở những cạnh cần in sát mép.

Nếu một trang cần sửa, hãy điều chỉnh khổ trang hoặc thiết lập tràn lề trong tệp nguồn, xuất lại PDF có kèm các khung in rồi kiểm tra bản mới.

[Công cụ chế bản in của Adobe Acrobat](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
