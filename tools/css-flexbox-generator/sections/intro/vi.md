## Căn giữa phần tử bằng CSS Flexbox

Chọn ví dụ căn giữa và sao chép CSS. Áp dụng lớp `.container` cho phần tử cha hoặc thay bộ chọn bằng bộ chọn của bạn. Các phần tử con trực tiếp sẽ trở thành mục flex. Để căn giữa biểu mẫu đăng nhập theo chiều dọc, hãy tăng chiều cao của phần tử cha, chẳng hạn `min-height: 100dvh` để chiếm toàn màn hình.

Với `flex-direction: row` trong chế độ viết ngang, `justify-content` phân bố khoảng trống theo chiều ngang và `align-items` đặt các mục theo chiều dọc. Chuyển sang `column` sẽ hoán đổi các trục. Điểm bắt đầu của hàng tuân theo hướng văn bản của tài liệu. Đảo hàng thay đổi thứ tự hiển thị nhưng điều hướng bằng bàn phím vẫn theo thứ tự tài liệu.

## Tạo khoảng cách cho thanh công cụ hoặc xuống dòng thẻ

Với thanh công cụ có hai nhóm, `space-between` đẩy chúng về hai đầu khi có chỗ trống. `gap` 12px giữ ít nhất 12 pixel giữa các mục liền kề và không thêm đệm quanh vùng chứa. Nếu các phần tử con giãn ra chiếm hết chỗ, thay đổi `justify-content` có thể không tạo khác biệt nhìn thấy được.

Thử ví dụ xuống dòng và thay đổi số mục. Với `flex-wrap: wrap`, các mục chuyển sang dòng mới khi không còn vừa. Dùng `align-content` để định vị các dòng như một nhóm khi có thêm khoảng trống theo trục chéo. Thuộc tính này không có tác dụng với `nowrap`.

Mỗi dòng flex phân bố khoảng trống độc lập. Nếu các thẻ cần thẳng cột qua nhiều hàng, hãy thử [công cụ tạo CSS Grid](/vi/tools/css-grid-generator/).
