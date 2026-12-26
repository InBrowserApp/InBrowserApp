## Cách tạo hiệu ứng poster cho ảnh

Chọn ảnh PNG, JPEG hoặc WebP, hoặc thử ảnh mẫu. Để làm áp phích hay ảnh tham khảo khi vẽ, hãy bắt đầu với **4 mức trên mỗi kênh**. Thử 2 mức để làm nổi bật hình khối hoặc 8 mức để giữ chi tiết khuôn mặt. So sánh với ảnh gốc ở kích thước thực trước khi tải xuống.

## Ảnh sẽ có bao nhiêu màu?

Giá trị của từng kênh đỏ, lục và lam được làm tròn về mức gần nhất. Với 4 mức, mỗi kênh có thể nhận giá trị 0, 85, 170 hoặc 255. Ví dụ về một điểm ảnh RGB: `(60, 150, 220)` → `(85, 170, 255)`. Có **tối đa 64 tổ hợp RGB**. Số màu thực tế tùy thuộc vào ảnh gốc.

Ngay cả với 2 mức, ảnh vẫn có thể có 8 màu. Để tạo các chấm đen trắng, hãy thử [dithering](../image-dithering/). Nếu cần chỉnh sửa đường dẫn, hãy [chuyển ảnh sang dạng vector](../image-vectorizer/).

Tệp PNG giữ nguyên kích thước tính bằng pixel và độ trong suốt. Màu ở các mép bán trong suốt có thể trông khác khi đổi nền.
