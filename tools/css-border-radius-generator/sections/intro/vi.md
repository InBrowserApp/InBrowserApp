## Bo góc thẻ hoặc nút

Bắt đầu với mẫu có sẵn, rồi kéo thanh trượt hoặc chọn thanh trượt và dùng phím mũi tên. Bỏ liên kết để chỉnh từng góc riêng. Bản xem trước dùng cùng giá trị `border-radius` mà bạn sao chép. Dán khai báo vào quy tắc CSS của phần tử. Không bắt buộc hiển thị đường viền.

Dùng `24px` cho bán kính cố định. Với nút hình viên thuốc, dùng bán kính pixel ít nhất bằng một nửa chiều cao nút. Khi nút rộng hơn chiều cao, trình duyệt giảm bán kính quá lớn cho đến khi hai đầu thành nửa đường tròn. Trong khi đó, `50%` tạo hình elip trên hình chữ nhật và hình tròn trên hình vuông.

## Cách đọc cú pháp rút gọn border-radius

Bốn giá trị đi theo chiều kim đồng hồ từ góc trên trái, bất kể hướng văn bản. Công cụ rút gọn các giá trị lặp lại khi có thể.

- `border-radius: 24px;` bo đều cả bốn góc.
- `border-radius: 40px 0;` bo góc trên trái và dưới phải, giữ hai góc còn lại vuông.
- `border-radius: 8px 16px 24px;` dùng 16 pixel cho cả góc trên phải và dưới trái.

## Khi nào dùng dấu gạch chéo

Tách bán kính ngang và dọc để vẽ góc elip. Trong `border-radius: 30% / 15%;`, bán kính ngang của mỗi đường cong bằng 30% chiều rộng hộp và bán kính dọc bằng 15% chiều cao. Hai bên dấu gạch chéo tuân theo cùng thứ tự góc. Đổi đơn vị giữ nguyên các con số nhưng thay đổi ý nghĩa của chúng.

Nếu hai đường cong chồng lên nhau trên bất kỳ cạnh nào, trình duyệt giảm tất cả bán kính theo cùng một tỷ lệ. Hãy kiểm tra hình ở kích thước thực của phần tử, nhất là khi dùng phần trăm. Để tạo kiểu cho cùng thẻ, hãy thử [công cụ tạo bóng hộp CSS](/vi/tools/css-box-shadow-generator/) hoặc [công cụ tạo chuyển màu CSS](/vi/tools/css-gradient-generator/).
