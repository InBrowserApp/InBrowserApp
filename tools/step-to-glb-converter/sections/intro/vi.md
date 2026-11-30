## Chuyển STEP hoặc STP sang GLB

Chọn **Mở tệp** hoặc thả mô hình `.step` hay `.stp` vào trình chuyển đổi. Quá trình chuyển đổi diễn ra ngay trong trình duyệt và tệp được giữ trên thiết bị của bạn. Khi xuất cụm lắp ráp, hãy đưa tất cả chi tiết vào cùng một tệp STEP. Chọn **Thử ví dụ** để chuyển đổi mô hình giá đỡ mẫu, sau đó chọn **Tải xuống GLB** và mở kết quả bằng [Trình xem GLB / glTF](../gltf-viewer/).

## Kiểm tra tỷ lệ và hướng

GLB là tệp glTF nhị phân gói toàn bộ cảnh 3D trong một tệp để dùng trong trình xem trên web và các ứng dụng khác. GLB dùng đơn vị mét, nên một cạnh dài 60 mm trong mô hình STEP sẽ dài 0,06 m trong GLB. Trình chuyển đổi đưa trục Z của STEP về trục Y hướng lên theo quy ước của glTF. Vị trí tương đối giữa các chi tiết được giữ nguyên.

## GLB giữ lại những gì

Trình chuyển đổi tạo lưới tam giác từ các bề mặt CAD được hỗ trợ, giữ từng chi tiết trong một lưới riêng và giữ lại màu của vật thể và các mặt nếu được hỗ trợ. Các bề mặt cong được thể hiện gần đúng bằng lưới. Hãy giữ tệp STEP để chỉnh sửa hoặc đo các bề mặt CAD gốc.

Để kiểm tra mô hình CAD trước khi chuyển đổi, hãy mở mô hình bằng [Trình xem STEP](../step-viewer/). Nếu phần mềm cắt lớp dùng STL, hãy dùng [Trình chuyển đổi STEP sang STL](../step-to-stl-converter/).
