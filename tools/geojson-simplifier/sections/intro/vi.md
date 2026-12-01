## Cách đơn giản hóa tệp GeoJSON

Mở tệp GeoJSON có tọa độ kinh độ và vĩ độ WGS 84. Đặt tỷ lệ phần trăm đỉnh có thể loại bỏ cần giữ lại và áp dụng. Chuyển giữa bản ban đầu và bản đã đơn giản hóa trên bản đồ, so sánh số đỉnh và kích thước tệp, rồi tải kết quả. Đơn giản hóa đường và ranh giới đa giác có thể giúp tệp dễ tải hơn trên bản đồ web.

## Ý nghĩa của tỷ lệ phần trăm

Tỷ lệ này áp dụng cho các đỉnh có thể loại bỏ. Ví dụ, 35% yêu cầu giữ lại khoảng 35% số đỉnh có thể loại bỏ. Các đầu đường và nút giao cần giữ có thể làm tỷ lệ tính trên tổng số đỉnh cao hơn. Các ranh giới chung trùng khớp được đơn giản hóa cùng nhau. Quá trình cố gắng giữ lại từng đối tượng đa giác, nhưng các lỗ nhỏ và phần của đối tượng nhiều thành phần có thể mất chi tiết.

## GeoJSON sau khi đơn giản hóa giữ lại gì

Công cụ giữ lại ID đối tượng, thuộc tính và tọa độ điểm. Đường và đa giác đã đơn giản hóa chỉ dùng kinh độ và vĩ độ, vì vậy hãy dùng tệp gốc nếu cần độ cao của các hình này. Trước khi dùng tỷ lệ thấp, hãy so sánh kết quả ở tỷ lệ hiển thị dự kiến. Tệp gốc, bản xem trước và quá trình chuyển đổi đều nằm trong trình duyệt.
