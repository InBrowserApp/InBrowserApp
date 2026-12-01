## Tạo bố cục CSS Grid

Bắt đầu với bố cục trang, lưới thẻ hoặc lưới trống. Đặt số cột và hàng, rồi điều chỉnh khoảng cách giữa chúng. Trong **Kích thước dải lưới**, đặt chiều rộng hoặc chiều cao cho từng dải. Ví dụ, thanh bên `12rem` cạnh cột nội dung `1fr` sẽ dành phần không gian còn lại cho nội dung.

## Đặt phần tử vào vùng lưới có tên

Chọn một ô trống rồi chọn ô ở góc đối diện của hình chữ nhật. Chọn cùng một ô hai lần để tạo vùng chỉ gồm một ô. Chọn vùng hiện có để đổi tên hoặc xóa. CSS được tạo dùng `grid-template-areas` trên phần tử chứa và `grid-area` trên từng phần tử. Mỗi tên phải chiếm một vùng hình chữ nhật, vì vậy vùng mới cần các ô riêng.

## Sao chép CSS và HTML vào dự án

Sao chép CSS vào bảng định kiểu và HTML vào trang hoặc thành phần của bạn. Các tên lớp được tạo liên kết phần tử với vùng tương ứng. Thay văn bản giữ chỗ bằng nội dung của bạn. Dùng các đơn vị như `fr`, `rem` và `%`, hoặc một dải như `minmax(8rem, 1fr)`, để bố cục thích ứng với phần tử chứa.

## Tìm hiểu dải lưới và khoảng cách

Dải lưới là không gian của một hàng hoặc một cột. Dải `fr` nhận một phần không gian còn lại, còn `auto` có thể điều chỉnh kích thước dải theo nội dung. Khoảng cách tạo không gian giữa các dải liền kề. Dùng padding trên phần tử chứa khi cần khoảng trống quanh toàn bộ lưới.
