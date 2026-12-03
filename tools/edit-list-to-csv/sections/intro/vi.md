## Tạo danh sách clip cho khâu hậu kỳ

Chọn tệp CMX 3600 EDL hoặc Final Cut Pro FCPXML. Với EDL, chọn tốc độ khung hình của dự án đã xuất tệp. Xem trước danh sách và kiểm tra các mục bị bỏ qua, rồi chọn **Tải CSV** để gửi danh sách clip cho nhóm chỉnh màu, âm thanh hoặc sản xuất. Tệp được xử lý ngay trong trình duyệt.

## Cách đọc điểm vào và điểm ra

Điểm vào và điểm ra trong nguồn cho biết phần tư liệu được sử dụng. Hai điểm trên dòng thời gian cho biết clip nằm ở đâu trong bản dựng. Điểm ra nằm ngay sau khung hình cuối. Thời lượng được đo trên dòng thời gian. CSV giữ nguyên mã thời gian EDL và tên cuộn nguồn (reel). Với FCPXML, CSV hiển thị mã thời gian theo khung hình khi mốc thời gian khớp với tốc độ khung hình khai báo, đồng thời giữ các giá trị thời gian chính xác tính bằng giây trong các cột riêng.

## Công cụ nhận những kiểu dựng nào?

Các mục CMX 3600 giữ nguyên mã thao tác dựng. Công cụ hỗ trợ dự án Final Cut Pro dùng clip tham chiếu trực tiếp đến tư liệu, kể cả clip nối với clip được hỗ trợ hoặc với một khoảng trống. Clip gộp, clip đa máy quay, clip đã đồng bộ và clip đã đổi tốc độ xuất hiện trong danh sách mục bị bỏ qua nếu không thể xác định tư liệu và mốc thời gian. Với gói FCPXML, mở tệp XML bên trong gói. Đối chiếu danh sách clip với dự án gốc khi kiểm tra bản bàn giao.

[Hướng dẫn xuất EDL của Adobe](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Tài liệu của Apple về mốc thời gian trong FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
