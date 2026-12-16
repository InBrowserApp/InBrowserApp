## Cách tạo CSS transform

Di chuyển thanh trượt hoặc dùng phím mũi tên để điều chỉnh nhỏ. Chọn điểm xoay trong lưới chín điểm rồi sao chép các khai báo vào quy tắc CSS. Bản xem trước thu nhỏ khi cần để giữ cả hộp ban đầu và hộp đã biến đổi trong tầm nhìn. Việc thu nhỏ này tách biệt với tỷ lệ trong CSS.

Ví dụ, các khai báo sau di chuyển một thẻ sang phải 24 pixel và xoay 15 độ quanh góc trên trái.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Vì sao thứ tự biến đổi quan trọng?

Công cụ viết các hàm theo thứ tự cố định và bỏ những hàm không có tác dụng. Để theo dõi một điểm trên phần tử, bắt đầu từ bên phải với `scale()`, `skewY()`, `skewX()`, `rotate()`, rồi `translate()`. Đặt phép tịnh tiến cuối cùng trong phép tính này giữ chuyển động ngang và dọc theo các trục trang. Đổi thứ tự xoay và tịnh tiến có thể thay đổi vị trí cuối.

## Gốc biến đổi hoạt động thế nào?

`transform-origin` mặc định của hộp HTML là `50% 50%`. Phần trăm thứ nhất tính từ cạnh trái và phần thứ hai từ cạnh trên. Chọn một góc để xoay phần tử như tấm bảng có bản lề. Thay gốc không tạo hiệu ứng nhìn thấy khi chỉ tịnh tiến.

Phép biến đổi thay đổi cách phần tử được vẽ. Các phần tử xung quanh vẫn dùng không gian bố cục ban đầu của nó. Để làm mượt thay đổi giữa hai trạng thái, hãy thử [công cụ tạo CSS cubic-bezier](/vi/tools/css-cubic-bezier-generator/).
