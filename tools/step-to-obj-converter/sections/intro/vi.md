## Chuyển STEP hoặc STP sang Wavefront OBJ

Chọn **Mở tệp** hoặc thả mô hình `.step` hay `.stp` vào trình chuyển đổi. Nếu chuyển đổi cụm lắp ráp, hãy xuất một tệp STEP chứa tất cả chi tiết trước. Chọn **Thử ví dụ** để chuyển đổi mô hình giá đỡ mẫu, rồi tải tệp `.obj` xuống và mở trong phần mềm dựng mô hình 3D hoặc trình xem trực tuyến. Quá trình chuyển đổi diễn ra ngay trong trình duyệt. [Trình xem OBJ](../obj-viewer/)

## Giữ vị trí chi tiết, tỷ lệ và các trục

OBJ lưu tọa độ mà không kèm đơn vị. Trình chuyển đổi tính tọa độ theo milimét, nên một cạnh dài 60 mm sẽ có độ dài 60 theo tọa độ trong OBJ. Hãy chọn milimét khi nhập tệp hoặc áp dụng tỷ lệ phù hợp nếu dự án dùng mét. Các trục của mô hình STEP và vị trí các chi tiết được giữ nguyên. Nếu phần mềm nhập yêu cầu chọn trục hướng lên, hãy chọn theo hướng của mô hình gốc.

## OBJ giữ lại những gì

Trình chuyển đổi tạo lưới tam giác từ các bề mặt CAD được hỗ trợ, lưu các chi tiết xuất ra thành đối tượng có tên và kèm theo pháp tuyến đỉnh nếu có. Bề mặt cong được biểu diễn bằng các tam giác. Hãy giữ tệp STEP để chỉnh sửa hoặc đo hình học CAD gốc. Tệp `.obj` chứa dữ liệu hình học. Nếu muốn giữ màu của vật thể và các mặt được hỗ trợ trong một tệp, hãy dùng trình chuyển đổi GLB. [Trình chuyển đổi STEP sang GLB](../step-to-glb-converter/)
