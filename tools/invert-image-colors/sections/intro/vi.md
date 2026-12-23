## Cách đảo màu ảnh

Chọn ảnh tĩnh PNG, JPEG hoặc WebP, thả vào đây hoặc dán từ bộ nhớ tạm. So sánh ảnh gốc với âm bản rồi tải PNG đã đảo ở kích thước pixel ban đầu. Xử lý diễn ra trong trình duyệt.

Dùng để biến ảnh chụp màn hình tối thành bản in sáng, đảo nét vẽ đen trắng hoặc xem trước phim âm bản đen trắng đã quét. Mọi màu đều thay đổi. Để đổi một màu, dùng [công cụ thay màu ảnh](/vi/tools/image-color-replacer/).

## Điều gì xảy ra với từng pixel?

Với mỗi kênh đỏ, lục và lam, lấy 255 trừ giá trị 8 bit. Đen thành trắng, đỏ thành lơ và `RGB(32, 100, 220)` thành `RGB(223, 155, 35)`. Hướng ảnh không đổi.

Độ mờ đục giữ nguyên; vùng hoàn toàn trong suốt vẫn vô hình. Chuyển đổi màu của trình duyệt và làm tròn quanh cạnh bán trong suốt có thể thay đổi nhẹ giá trị RGB. PNG chứa pixel đã kết xuất và không sao chép siêu dữ liệu máy ảnh gốc.

## Có thể biến phim âm bản thành dương bản không?

Đảo bản quét đơn sắc tạo ảnh dương bản. Phim màu thường có mặt nạ cam mà đảo màu đơn giản không thể hiệu chỉnh. Với bản quét đơn sắc có màu đen nhạt, hãy chỉnh [độ sáng và tương phản](/vi/tools/image-brightness-contrast/) sau khi đảo.

Dùng tệp tối đa 64 MiB và 12 megapixel, mỗi cạnh không quá 8192 pixel. Với tệp lớn hơn, hãy [đổi kích thước ảnh](/vi/tools/image-resizer/) trước.
