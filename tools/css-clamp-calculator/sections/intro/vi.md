## Tạo kích thước CSS co giãn

Nhập hai chiều rộng khung nhìn và kích thước mong muốn tại mỗi chiều rộng. Ví dụ, đặt cỡ chữ tiêu đề là `16px` tại khung nhìn `320px` và `32px` tại `1280px`. Sao chép biểu thức `clamp()` được tạo vào một thuộc tính độ dài như `font-size`, `padding` hoặc `gap`.

## Cách biểu thức clamp() hoạt động

CSS dùng giá trị tối thiểu, giá trị ưu tiên và giá trị tối đa. Giá trị ưu tiên kết hợp một phần cố định với một phần `vw` để nội suy giữa hai điểm đầu cuối. Ngoài khoảng đó, kích thước giữ nguyên ở giá trị của điểm gần nhất. Để kích thước giảm khi khung nhìn rộng hơn, hãy đặt kích thước cuối nhỏ hơn. Các đối số CSS vẫn đặt kích thước có giá trị số nhỏ hơn ở đầu.

## Chọn px hoặc rem

Dùng `px` khi muốn cả hai giới hạn được biểu thị bằng pixel. Chọn `rem` cho các giới hạn tương đối với cỡ chữ gốc của trang và nhập cỡ chữ gốc mà thiết kế sử dụng. Với cỡ chữ gốc `16px`, `24px` bằng `1.5rem`. Nếu cỡ chữ gốc của trang thay đổi, giá trị thực tế và các ngưỡng khung nhìn của biểu thức dựa trên rem cũng có thể thay đổi.

## Kiểm tra kết quả ở nhiều chiều rộng

Dùng thanh trượt xem trước hoặc nhập chiều rộng để kiểm tra kích thước tính được theo pixel. So sánh cả hai điểm đầu cuối và một khung nhìn ở giữa. Bản xem trước áp dụng cỡ chữ gốc bạn đã chọn. Với văn bản, hãy thử biểu thức trên trang ở các chiều rộng và mức thu phóng khác nhau.
