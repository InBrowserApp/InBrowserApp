## Kiểm tra tệp lắp ráp PCB trước khi đặt hàng

Mở danh sách linh kiện PCB (BOM) và tệp tọa độ lắp ráp (CPL) tương ứng, còn gọi là tệp pick-and-place hoặc centroid. Công cụ đối chiếu các mã tham chiếu linh kiện như `R1`, `C12` và `U3`, cho biết mã nào chỉ có trong một tệp, đánh dấu mã trùng trong từng tệp và kiểm tra xem từng dòng lắp ráp có tọa độ X và Y dạng số hay không.

Dùng các tệp xuất từ cùng một phiên bản bo mạch và cho đúng bộ linh kiện bạn định lắp. Tệp được đọc ngay trong trình duyệt trên thiết bị của bạn.

## Đọc kết quả đối chiếu

- **Thiếu trong CPL** nghĩa là một linh kiện có trong BOM nhưng công cụ không tìm thấy dòng tọa độ tương ứng. Kiểm tra xem footprint có bị loại khi xuất tọa độ hoặc mã tham chiếu có bị đổi hay không.
- **Thiếu trong BOM** nghĩa là có dòng tọa độ nhưng không có linh kiện tương ứng trong danh sách. Kiểm tra xem hai tệp có được xuất từ cùng bản thiết kế và cùng biến thể lắp ráp hay không.
- **Trùng mã tham chiếu** nghĩa là một mã xuất hiện nhiều lần trong cùng tệp. Xem các số dòng trong kết quả để tìm mục bị lặp, kể cả mục lặp ngay trong một dòng BOM có gộp nhiều linh kiện.
- **Tọa độ X/Y bị thiếu hoặc không hợp lệ** nghĩa là có tọa độ bị bỏ trống hoặc không đọc được. Tọa độ bằng 0 và tọa độ âm vẫn hợp lệ nếu dùng đúng gốc tọa độ lắp ráp của bo mạch.

Điểm kiểm tra, dấu căn chỉnh (fiducial) hoặc linh kiện được đánh dấu DNP (không lắp) có thể chỉ có trong một tệp theo chủ ý thiết kế. Dựa vào kết quả đối chiếu để xác định chênh lệch nào cần sửa. Kiểm tra góc xoay, mặt bo mạch và mã linh kiện trong phần mềm thiết kế PCB hoặc với đơn vị lắp ráp.

## Chuẩn bị tệp BOM và tệp tọa độ lắp ráp

Chọn tệp CSV, TSV hoặc XLSX. Với CPL, bạn cũng có thể dùng tệp tọa độ dạng văn bản của KiCad. Các tiêu đề phổ biến gồm `Designator`, `Reference` và `Ref` cho mã tham chiếu, `Mid X` / `Mid Y` hoặc `PosX` / `PosY` cho tọa độ lắp ráp. Với tệp XLSX, công cụ dùng trang tính đầu tiên có đủ các cột cần thiết.

Một ô BOM như `R1, R2, R3` được tính là ba mã tham chiếu. Trong bảng tọa độ lắp ráp, mỗi dòng chỉ nên chứa một mã. Thử tệp mẫu để xem kết quả hiển thị một dòng BOM gộp, một mục lắp ráp bị lặp và một mục thiếu tọa độ như thế nào.

[Yêu cầu của JLCPCB đối với tệp pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Tài liệu xuất tệp từ trình chỉnh sửa PCB của KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
