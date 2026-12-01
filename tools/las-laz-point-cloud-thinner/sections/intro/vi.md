## Mở đám mây điểm LAS hoặc LAZ

Mở tệp `.las` hoặc `.laz` từ khảo sát LiDAR, chuyến bay thiết bị bay không người lái hoặc quét 3D. LAZ là dạng nén của LAS. Số điểm ban đầu hiển thị trước khi lấy mẫu thưa. Dùng ví dụ địa hình để thử cả hai phương pháp trên cùng đám mây điểm.

## Chọn cách giảm số điểm

**Giữ một điểm sau mỗi N điểm** lấy mẫu các bản ghi điểm theo thứ tự lưu trữ. Giá trị 4 giữ điểm đầu tiên và sau đó cứ mỗi bốn điểm giữ một điểm. Dùng cách này để giảm số điểm theo mức có thể dự đoán khi chuẩn bị đám mây nhỏ hơn cho phân tích hoặc trực quan hóa.

**Giữ một điểm trong mỗi voxel** nhóm các điểm vào lưới ba chiều. Điểm gốc đầu tiên trong mỗi khối lập phương có điểm được giữ lại. Voxel lớn hơn loại bỏ nhiều điểm hơn ở vùng dày đặc. Nhập kích thước theo đơn vị tọa độ của tệp. Ví dụ, kích thước voxel 1 là khối lập phương cạnh một mét khi tọa độ nguồn dùng mét.

## Xuất đám mây điểm đã lấy mẫu thưa dưới dạng LAS

So sánh số điểm giữ lại và loại bỏ, rồi tải kết quả dưới dạng tệp `.las` không nén. Tệp xuất giữ tọa độ gốc, phân loại, cường độ, màu sắc nếu có và thuộc tính bổ sung của các điểm được chọn. Hệ quy chiếu tọa độ nguồn được giữ nếu có; số điểm và ranh giới được tính lại. Tệp LAS đầu ra có thể lớn hơn tệp LAZ nguồn đã nén.

## Các tệp LAS và LAZ được hỗ trợ

Công cụ hỗ trợ LAS 1.0 đến 1.4 với định dạng điểm 0–3 và 6–8. Tệp có định dạng điểm dạng sóng cần quy trình hỗ trợ dạng sóng. Nếu tệp dùng chế độ tương thích LASzip, trước tiên hãy xuất tệp theo định dạng điểm LAS gốc. Quá trình lấy mẫu thưa chạy trên thiết bị. Đám mây lớn mất nhiều thời gian xử lý hơn; bạn có thể hủy và thay đổi cài đặt lấy mẫu bất cứ lúc nào.
