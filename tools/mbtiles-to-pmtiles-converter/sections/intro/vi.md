## Chuyển tệp MBTiles sang PMTiles v3

Mở tệp `.mbtiles` và tải tệp `.pmtiles` được tạo. Trước khi tải xuống, hãy kiểm tra định dạng và số lượng ô bản đồ, khoảng mức thu phóng và kích thước đầu ra. Dùng thử bản đồ bến cảng có sẵn để xem cách chuyển đổi. Tệp lưu trữ được xử lý trên thiết bị của bạn.

## Giữ các ô bản đồ hiện có

Công cụ thay đổi cách đóng gói các ô bản đồ và giữ nguyên nội dung cùng vùng phủ. Công cụ hỗ trợ ô vector MVT và ô raster PNG, JPEG, WebP hoặc AVIF. Thông tin ghi công, thông tin lớp vector và các siêu dữ liệu bản đồ khác cũng được giữ lại. Hãy dùng tệp lưu trữ chỉ có một định dạng ô, dung lượng tối đa 128 MiB, không quá 100.000 ô và có mức thu phóng từ 0 đến 26.

## Dùng tệp PMTiles trên web

PMTiles lưu chỉ mục và dữ liệu các ô bản đồ trong một tệp. Khi máy chủ hỗ trợ yêu cầu theo phạm vi byte qua HTTP, công cụ bản đồ như MapLibre có thể chỉ yêu cầu dữ liệu của các ô đang hiển thị. Hãy mở kết quả trong Trình xem PMTiles để kiểm tra tệp lưu trữ trước khi xuất bản.
