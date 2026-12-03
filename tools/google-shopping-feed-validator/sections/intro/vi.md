## Kiểm tra nguồn cấp dữ liệu Google Shopping trước khi tải lên

Mở tệp sản phẩm dành cho Google Merchant Center hoặc dán nội dung của tệp. Công cụ đọc văn bản phân tách bằng tab và XML của Google dạng RSS hoặc Atom. Bạn cũng có thể kiểm tra dữ liệu CSV trước khi lưu thành tệp phân tách bằng tab để dùng trong Merchant Center. Chọn **Thử dữ liệu mẫu** để xem cách công cụ báo các thuộc tính bị thiếu và liên kết sai định dạng. Tệp được xử lý trong trình duyệt của bạn.

## Sửa thuộc tính, giá, trạng thái còn hàng và liên kết

Mỗi sản phẩm cần có `id` riêng và các thuộc tính cơ bản, gồm tiêu đề, nội dung mô tả, liên kết sản phẩm, liên kết hình ảnh, giá và trạng thái còn hàng. Dùng tên thuộc tính bằng tiếng Anh và giữ dấu gạch dưới trong những tên như `image_link`. Báo cáo chỉ ra dòng trong bảng tính hoặc mặt hàng trong XML và hiển thị mã sản phẩm nếu có.

Viết giá như `19.99 USD`, với dấu chấm thập phân và mã tiền tệ gồm ba chữ cái. Dùng `in_stock`, `out_of_stock`, `preorder` hoặc `backorder` cho trạng thái còn hàng. Thêm `availability_date` cho mặt hàng đặt trước hoặc đặt hàng chờ bổ sung. Dùng liên kết HTTP hoặc HTTPS đầy đủ và mã hóa khoảng trắng trong URL thành `%20`.

## Kiểm tra lại nguồn cấp dữ liệu đã sửa

Sửa tệp gốc, sau đó mở lại tệp hoặc dán dữ liệu đã cập nhật rồi chọn **Kiểm tra nguồn cấp dữ liệu**. Với tệp văn bản, dòng 1 là hàng tiêu đề. Với XML, mặt hàng được đánh số theo thứ tự sản phẩm trong tệp.

Công cụ kiểm tra nội dung của nguồn cấp dữ liệu và cú pháp liên kết. Merchant Center còn đối chiếu dữ liệu với các trang sản phẩm và áp dụng quy định theo thị trường, danh mục và tài khoản. Xem [quy cách dữ liệu sản phẩm của Google](https://support.google.com/merchants/answer/7052112?hl=en) để biết những yêu cầu này và các thuộc tính khác.
