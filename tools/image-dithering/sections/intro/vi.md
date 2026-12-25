## Chuyển ảnh thành các chấm đen trắng

Chọn ảnh tĩnh PNG, JPEG hoặc WebP, hoặc thử ảnh mẫu. Bắt đầu với **100%** để giữ chuyển sắc trên khuôn mặt và bầu trời. Giảm cường độ để đường viền logo gọn hơn. Ở **0%**, một ngưỡng độ sáng duy nhất chuyển mỗi pixel thành đen hoặc trắng.

So sánh kết quả với ảnh gốc và chuyển sang kích thước thực để xem mẫu chấm. Bản xem vừa khung có thể trông xám vì trình duyệt thu nhỏ các chấm lân cận cùng nhau. Tải PNG để giữ kích thước pixel gốc.

## Dithering Floyd–Steinberg hoạt động thế nào

Mỗi pixel được ghép trên nền trắng và chuyển thành giá trị độ sáng, rồi được thay bằng màu đen hoặc trắng gần nhất. Ở cường độ tối đa, phần sai lệch được truyền đến bốn pixel lân cận chưa xử lý. Pixel bên phải nhận 7/16; ba pixel phía dưới lần lượt nhận 3/16, 5/16 và 1/16 từ trái sang phải.

Ví dụ, một vùng xám trung bình trở thành hỗn hợp chấm đen và trắng. Nhìn từ xa, mẫu chấm tạo cảm giác có sắc độ trung gian dù ảnh đầu ra chỉ có hai màu.

## Chuẩn bị ảnh cho giấy điện tử hoặc in nhiệt

Trước tiên, [đổi kích thước ảnh](/tools/image-resizer/) theo độ phân giải thiết bị. Với màn hình 800 × 480, hãy chuẩn bị ảnh 800 × 480 trước khi dithering. Đổi kích thước sau đó có thể làm mờ mẫu chấm và tạo lại màu xám.

PNG dùng các pixel đen trắng không trong suốt. Cách mã hóa tệp có thể dùng hơn một bit cho mỗi pixel. Nếu phần mềm cần BMP 1 bit, hãy mở PNG đã tải trong [công cụ chuyển đổi BMP](/tools/image-to-bmp-converter/) và chọn 1 bit.
