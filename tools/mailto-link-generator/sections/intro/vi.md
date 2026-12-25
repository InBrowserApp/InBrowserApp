## Cách tạo liên kết email

Nhập địa chỉ người nhận, ví dụ `hello@example.com`. Nếu muốn chuẩn bị thư nháp cho người gửi, hãy thêm tiêu đề hoặc nội dung dạng văn bản thuần túy. Phân cách các địa chỉ bằng dấu phẩy. Bạn cũng có thể để trống người nhận để tạo mẫu dùng lại nhiều lần.

- **Liên kết mailto** dùng để dán vào ô URL trong trình chỉnh sửa trang web, nút bấm hoặc chữ ký email. Ví dụ, `mailto:hello@example.com?subject=Order%20status` điền sẵn người nhận và tiêu đề “Order status” (tình trạng đơn hàng).
- **Mã HTML** dùng để chèn vào mã nguồn HTML của trang. Bạn có thể chọn nội dung hiển thị cho liên kết, chẳng hạn “Hỏi về đơn hàng”. Dòng chữ này không xuất hiện trong email.

## Khoảng trắng, ký tự đặc biệt và dấu xuống dòng

Trong URL mailto, khoảng trắng được mã hóa thành `%20`, dấu cộng thành `%2B` và dấu xuống dòng thành `%0D%0A`. Chỉ cần nhập văn bản gốc một lần. Ví dụ, `A & B` trở thành `A%20%26%20B`. Phiên bản HTML dùng `&amp;` giữa các trường để trình duyệt đọc đúng URL. Dùng [Bộ mã hóa/giải mã thành phần URL](/vi/tools/url-component-encoder-decoder/) để kiểm tra từng giá trị đã mã hóa.

## Điều gì xảy ra khi mở liên kết?

Ứng dụng email đã thiết lập có thể mở một thư nháp chỉnh sửa được. Người gửi xem lại và quyết định có gửi hay không. Một số ứng dụng bỏ qua Cc hoặc Bcc, cắt bớt thư nháp dài hoặc yêu cầu cài đặt ứng dụng email mặc định. Hãy viết ngắn gọn và thử liên kết trên các thiết bị dự kiến sử dụng. Liên kết mailto tiêu chuẩn không cho phép đính kèm tệp.

Mọi trường đều hiển thị trong liên kết, kể cả Bcc. Không đưa địa chỉ cá nhân hoặc thông tin mật vào liên kết công khai. Công cụ này nhận địa chỉ email ASCII thông dụng, không kèm tên hiển thị. [Trình xác thực email](/vi/tools/email-validator/) có thể kiểm tra cấu trúc địa chỉ nhưng không xác nhận được hộp thư có tồn tại hay không.
