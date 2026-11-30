## Nén mô hình GLB trong trình duyệt

Mở hoặc thả tệp `.glb` chứa đủ tài nguyên, chọn phần cần nén rồi chọn **Nén GLB**. So sánh dung lượng tệp gốc và tệp đã nén, sau đó tải xuống bản có dung lượng nhỏ hơn. Giữ tệp gốc nếu cài đặt đã chọn không làm giảm dung lượng. Mô hình được giữ trên thiết bị của bạn.

**Nén dữ liệu hình học** dùng Meshopt cho dữ liệu đỉnh và chỉ mục có thể nén. Cách lưu dữ liệu thay đổi, còn giá trị gốc, số tam giác, vật liệu và dữ liệu hoạt ảnh vẫn được giữ nguyên. Nếu hình học trong tệp đã được nén, dung lượng có thể chỉ giảm thêm một chút.

## Giảm dung lượng họa tiết nhúng

**Chuyển họa tiết màu sang WebP** có thể giảm dung lượng của các họa tiết màu PNG và JPEG nhúng trong tệp. Hạ **Chất lượng họa tiết** để có tệp nhỏ hơn, hoặc đặt **Kích thước họa tiết tối đa** để thu ngắn cạnh dài nhất mà vẫn giữ tỷ lệ chiều rộng và chiều cao. Họa tiết lớn thường chiếm phần đáng kể trong dung lượng của mô hình nhiều chi tiết.

Công cụ dùng chế độ nén có mất dữ liệu khi chuyển sang WebP, nên chi tiết hình ảnh có thể thay đổi. Bản đồ pháp tuyến, các họa tiết dữ liệu khác và họa tiết màu dùng mặt nạ alpha được giữ nguyên định dạng. Hãy kiểm tra kết quả ở khoảng cách và điều kiện ánh sáng mà bạn định sử dụng.

## Kiểm tra khả năng tương thích của trình xem

Kết quả liệt kê các phần mở rộng nén đã được thêm. Trình xem glTF 2.0 cần hỗ trợ các phần mở rộng mà tệp sử dụng, chẳng hạn `EXT_meshopt_compression` hoặc `EXT_texture_webp`. Trước khi chia sẻ, hãy mở tệp đã tải xuống trong [Trình xem GLB / glTF](/tools/gltf-viewer/) để kiểm tra mô hình và vật liệu.
