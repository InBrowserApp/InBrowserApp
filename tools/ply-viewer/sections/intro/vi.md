## Mở đám mây điểm hoặc lưới PLY

Mở hoặc thả tệp `.ply` để xem ở dạng 3D. Trình xem đọc PLY văn bản ASCII và PLY nhị phân theo cả thứ tự byte little-endian và big-endian. Bạn có thể xem đám mây điểm từ bản quét hoặc lưới đa giác do phần mềm 3D xuất ra. Tệp được giữ trên thiết bị của bạn. Hãy thử mẫu địa hình có màu tích hợp sẵn để làm quen với chế độ xem đám mây điểm.

## Kiểm tra điểm, bề mặt và màu sắc

Kéo để xoay. Cuộn hoặc chụm hay tách hai ngón tay để thu phóng. Khi xem đám mây điểm, tăng **Kích thước điểm** để nhìn rõ các điểm cách xa nhau, hoặc giảm để dễ phân biệt các điểm nằm sát nhau. Thiết lập này điều chỉnh cách hiển thị điểm trên màn hình. Khi xem lưới, bạn có thể chuyển sang chế độ khung dây hoặc đo khoảng cách giữa hai điểm trên bề mặt.

Tệp PLY có thể lưu màu RGB riêng cho từng điểm hoặc đỉnh lưới. Trình xem dùng các màu này nếu tệp có lưu. Dữ liệu hình học PLY tiêu chuẩn lưu tọa độ và có thể mô tả các mặt đa giác nối các đỉnh. Trình xem chia các đa giác thành tam giác để hiển thị.

## Đọc số lượng và kích thước

**Số điểm** là số vị trí được ghi trong đám mây điểm. Với lưới, trình xem hiển thị **Số đỉnh** trong tệp và **Số tam giác** của lưới sau khi chia các mặt đa giác để hiển thị. Kích thước tổng thể dựa trên tọa độ trong tệp. Đơn vị chiều dài của PLY phụ thuộc vào nguồn tệp, vì vậy hãy đọc số đo theo đơn vị của thiết bị quét gốc hoặc thiết lập xuất tệp.

Nếu lưới được lưu dưới dạng STL, hãy mở bằng [Trình xem STL](../stl-viewer/).
