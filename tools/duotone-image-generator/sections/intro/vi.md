## Cách tạo ảnh duotone

Chọn ảnh tĩnh PNG, JPEG hoặc WebP hoặc thử ví dụ. Chọn cặp màu rồi chỉnh **Vùng tối** và **Vùng sáng**. Dùng **Đảo màu** để đưa màu sáng vào vùng tối. So sánh với ảnh gốc và tải PNG theo kích thước pixel ban đầu.

Với áp phích hoặc đầu bài viết, thử vùng tối tím đậm và vùng sáng vàng ấm. Để pha màu nhẹ hơn, giảm cường độ để một phần màu gốc hiện ra. Lấy mẫu màu logo bằng [công cụ trích bảng màu ảnh](/vi/tools/image-palette-extractor/).

## Hai màu ánh xạ theo độ sáng thế nào

Ở cường độ tối đa, màu đen ánh xạ thành màu vùng tối và màu trắng thành màu vùng sáng. Mỗi pixel ở giữa pha hai màu. Bộ lọc dùng trọng số 0,299, 0,587 và 0,114 cho các kênh đỏ, xanh lá và xanh dương để ước tính độ sáng. Với hai đầu đen trắng, pixel đỏ thuần thành xám có giá trị RGB 76 ở mỗi kênh.

Nếu ảnh thiếu chiều sâu, chọn hai màu có độ sáng khác biệt hơn hoặc [chỉnh độ tương phản](/vi/tools/image-brightness-contrast/) trước. Hai màu sáng tương tự có thể che chi tiết dù sắc độ khác nhau.

## PNG có chỉ hai màu không?

Duotone kỹ thuật số có các sắc trung gian để giữ chuyển màu mượt trên da, mây và vùng tối. Với mẫu chấm đen trắng, thử [dithering ảnh](/vi/tools/image-dithering/). PNG gồm pixel RGB với độ trong suốt gốc và không chứa các bản màu pha riêng để in bằng hai mực.

Xử lý diễn ra trong trình duyệt. Trình chỉnh sửa nhận ảnh tĩnh tối đa 64 MiB và 12 megapixel, không cạnh nào dài quá 8.192 pixel.
