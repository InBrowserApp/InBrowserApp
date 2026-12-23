## Cách tạo văn bản từ hàng CSV

Dán một vùng bảng tính hoặc mở tệp CSV hay TSV UTF-8. Đưa tên cột vào hàng đầu. Viết thông điệp rồi chọn cột để chèn phần giữ chỗ tại con trỏ. Mỗi hàng điền cùng mẫu một lần theo thứ tự ban đầu.

Ví dụ bắt đầu với bảng này.

```csv
Name,Order
Mina,0042
Alex,0075
```

Với `Xin chào {{Name}}, đơn hàng {{Order}} của bạn đã sẵn sàng.`, thông điệp đầu là “Xin chào Mina, đơn hàng 0042 của bạn đã sẵn sàng.” Thông điệp tiếp theo dùng Alex và 0075. Chọn dòng trống giữa các thông báo hoặc một lần xuống dòng cho danh sách sản phẩm. Sao chép kết quả hoặc tải một tệp TXT.

## Cách hoạt động của phần giữ chỗ

Tên cột phân biệt chữ hoa thường. Khoảng trắng đầu cuối được bỏ; khoảng trắng bên trong được phép như `{{First name}}`. Giữ tiêu đề duy nhất và tránh ngoặc nhọn, xuống dòng. Ô trống không chèn gì. Giá trị giữ dạng văn bản nên số không đầu được bảo toàn và phần giữ chỗ bên trong giá trị không được mở rộng lần nữa.

Đặt ô CSV chứa dấu phẩy hoặc xuống dòng trong dấu nháy. Dòng trống giữa các bản ghi bị bỏ qua. Nếu cột sai, hãy kiểm tra dấu phân cách hoặc sửa dữ liệu trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/).

## Trộn thư văn bản thuần

Dùng cho lời nhắc, mô tả danh mục hoặc danh sách tham chiếu. Xử lý diễn ra trong trình duyệt; công cụ không gửi tin nhắn hay chạy mã mẫu. Kiểm tra đầu ra trước khi chia sẻ. Để tạo tài liệu định dạng riêng cho mỗi hàng, dùng [công cụ điền mẫu Word](/vi/tools/word-template-filler/).
