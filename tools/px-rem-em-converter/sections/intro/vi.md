## Chuyển đổi giữa px, rem và em

Sửa bất kỳ ô nào trong ba ô để chuyển đổi hai giá trị còn lại. Đặt cỡ chữ tham chiếu phù hợp với bảng định kiểu bạn đang làm việc. Giá trị bạn sửa cuối cùng được giữ nguyên khi thay đổi cỡ chữ tham chiếu. Dùng nút sao chép bên cạnh kết quả để lấy độ dài CSS như `1.5rem`.

## Dùng cỡ chữ gốc cho rem

Trong hầu hết khai báo CSS, `rem` tương đối với cỡ chữ của phần tử gốc, thường là `html`. Với cỡ chữ gốc `16px`, `1rem` bằng `16px` và `24px` bằng `1.5rem`. Đặt trường cỡ chữ gốc theo giá trị được tính mà trang của bạn sử dụng.

## Chọn cỡ chữ tham chiếu phù hợp cho em

Khi đặt `font-size` bằng `em`, hãy dùng cỡ chữ được kế thừa làm tham chiếu. Với các thuộc tính như `padding` hoặc `margin`, dùng cỡ chữ tính được của chính phần tử đó. Với cỡ chữ tham chiếu `20px`, `1.2em` bằng `24px`. Cỡ chữ tham chiếu của em và rem có thể khác nhau trong cùng một bố cục.

## Kiểm tra công thức chuyển đổi

Để chuyển từ pixel, chia cho cỡ chữ tham chiếu tương ứng. Để chuyển lại sang pixel, nhân với cỡ chữ đó. Ví dụ, độ dài `24px` thành `1.5rem` với cỡ chữ gốc `16px` và thành `1.2em` với cỡ chữ tham chiếu `20px`. Ở đây `px` là pixel CSS. Công cụ hỗ trợ độ dài thập phân và có dấu khi thuộc tính CSS của bạn cho phép.
