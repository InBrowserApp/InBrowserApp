## Chuyển mô hình IGES sang STEP

Mở tệp `.igs` hay `.iges`, hoặc chọn **Thử mẫu IGES**. Công cụ tải bộ xử lý CAD Open CASCADE khi bắt đầu chuyển đổi rồi tạo tệp `.step`, còn gọi là STP. Chọn **Tải xuống STEP** để nhập tệp vào phần mềm CAD hoặc gửi cho người dùng STEP. Mô hình được giữ trên thiết bị của bạn.

IGES và STEP là các định dạng trao đổi CAD trung lập để chia sẻ mô hình giữa các ứng dụng. STEP lưu các đường cong, bề mặt, vỏ và khối đặc có thể chuyển dưới dạng hình học CAD. Quá trình xuất tập trung vào hình học và tô pô. Lịch sử tạo các đặc trưng CAD gốc và chú thích bản vẽ IGES vẫn nằm trong tệp nguồn.

## Giữ nguyên kích thước thực

Công cụ đọc đơn vị chiều dài được khai báo trong tệp IGES và ghi tọa độ STEP theo milimét. Chi tiết rộng 2 inch vẫn giữ nguyên kích thước thực và có chiều rộng 50,8 mm trong tệp đã xuất. Mô hình IGES có bề mặt hở có thể được xuất dưới dạng bề mặt. Những vật thể khối đặc chuyển đổi thành công vẫn có hình học dạng khối đặc.

## Kiểm tra tệp STEP sau khi chuyển đổi

Mở tệp đã tải xuống trong [Trình xem STEP](../step-viewer/) để kiểm tra hình dạng và kích thước tổng thể. Dùng [Trình xem IGES](../iges-viewer/) để kiểm tra mô hình nguồn trước khi chuyển đổi. Nếu cần một mô hình nhẹ để hiển thị trên web, hãy dùng [Trình chuyển đổi STEP sang GLB](../step-to-glb-converter/) để chuyển STEP thành lưới. [Tài liệu trao đổi dữ liệu Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
