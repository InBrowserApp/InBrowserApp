## Kiểm tra tệp mô hình Safetensors

Mở hoặc kéo thả tệp `.safetensors` từ thiết bị để xem các tensor trong tệp. Bạn có thể kiểm tra checkpoint, adapter LoRA hoặc một phần của mô hình đã được chia nhỏ. Hãy dùng tệp mẫu để thử công cụ. Trình duyệt đọc trường độ dài và phần đầu JSON, nên có thể kiểm tra tệp lớn vài gigabyte mà không cần nạp trọng số vào bộ nhớ hoặc tải chúng lên.

## Tìm tên, hình dạng và kiểu dữ liệu của tensor

Tìm theo tên lớp hoặc tham số, chẳng hạn `encoder` hay `weight`. Mỗi hàng hiển thị hình dạng đã khai báo, kiểu dữ liệu và số byte mà tensor chiếm. Ví dụ, `[768, 768]` mô tả một ma trận, `F16` là kiểu dấu phẩy động 16 bit và `BF16` là kiểu bfloat16. Dùng các thông tin này để so sánh các lớp hoặc kiểm tra xem tên và kích thước từng chiều của tensor trong checkpoint có đúng như dự kiến hay không.

## Đọc siêu dữ liệu từ checkpoint và adapter LoRA

Safetensors có thể lưu các trường văn bản tùy chỉnh ở phần đầu tệp. Tùy công cụ xuất tệp, các trường này có thể ghi lại thiết lập huấn luyện, thư viện tạo tệp hoặc định dạng trọng số. Sao chép siêu dữ liệu dưới dạng JSON để lưu cùng ghi chú của bạn. Mở riêng từng phần của mô hình để xem tensor và các trường của phần đó.
