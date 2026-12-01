## Chuyển đường bao SVG sang DXF

Mở hoặc kéo thả tệp vector `.svg`, hoặc thử bản vẽ tấm gá mẫu. Kiểm tra bản xem trước và kích thước đường bao, chọn milimét hoặc inch, rồi bấm **Tải xuống DXF**. Tệp DXF dạng ASCII chứa các đường đa tuyến có thể chỉnh sửa trong phần mềm CAD để chuẩn bị thiết kế cho máy cắt laser hoặc máy phay CNC.

## Tỷ lệ SVG được giữ như thế nào?

Công cụ dùng kích thước trang SVG và thuộc tính `viewBox` để xác định vị trí của các đối tượng hình học. Kích thước theo pixel được quy đổi ở mức 96 pixel trên mỗi inch. Ví dụ, đường bao rộng 96 pixel sẽ có chiều rộng 25,4 mm hoặc 1 in khi xuất. Khi đổi đơn vị, giá trị tọa độ và thiết lập đơn vị DXF thay đổi nhưng kích thước thực vẫn giữ nguyên. Hãy kiểm tra kích thước trong phần mềm CAD hoặc phần mềm điều khiển máy cắt trước khi gia công.

## Nội dung nào được chuyển đổi?

Đường dẫn, hình chữ nhật, hình tròn, hình elip, đoạn thẳng và đa giác được chuyển thành đường đa tuyến. Công cụ áp dụng thuộc tính `transform` của SVG trên các nhóm và giữ nguyên các đường bao khép kín. Đường cong được xấp xỉ bằng các đoạn thẳng ngắn để tệp có thể mở trong những ứng dụng hỗ trợ đường đa tuyến. Bản xem trước hiển thị hình học, bỏ qua màu, phần tô và độ dày nét của SVG.

Hãy chuyển văn bản và ký hiệu liên kết thành đường dẫn trong trình chỉnh sửa vector trước khi mở SVG. Công cụ bỏ qua ảnh raster, nội dung dùng vùng cắt hoặc mặt nạ, các SVG lồng nhau và hình được định vị bằng CSS. Để đưa hình học dựa trên CSS vào tệp kết quả, hãy xuất chúng thành đường dẫn từ trình chỉnh sửa. Dùng [Trình xem DXF](../dxf-viewer/) để kiểm tra bản vẽ đã xuất, hoặc dùng [Trình chuyển đổi DXF sang SVG](../dxf-to-svg-converter/) để chuyển đổi theo chiều ngược lại.
