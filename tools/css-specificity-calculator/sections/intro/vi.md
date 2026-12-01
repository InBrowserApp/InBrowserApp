## Tính và so sánh bộ chọn CSS

Dán một bộ chọn hoặc danh sách phân tách bằng dấu phẩy để xem các trọng số cạnh nhau. Hãy thử `#app .link, nav a:hover`. Khi so sánh nhiều bộ chọn, trọng số cao nhất được đánh dấu. Các trọng số cao nhất bằng nhau đều được đánh dấu.

## Đọc ba thành phần độ ưu tiên

Thành phần đầu đếm bộ chọn ID, thành phần thứ hai đếm bộ chọn lớp, thuộc tính và lớp giả, còn thành phần thứ ba đếm bộ chọn kiểu và phần tử giả. So sánh từng thành phần từ trái sang phải. Ví dụ, `(1, 0, 0)` cao hơn `(0, 10, 0)` vì thành phần đầu khác nhau. Bộ chọn phổ quát `*` và các tổ hợp không làm tăng trọng số.

## Tính đến các lớp giả dạng hàm

`:where()` có trọng số bằng không, kể cả mọi thứ bên trong. `:is()`, `:not()` và `:has()` dùng bộ chọn có độ ưu tiên cao nhất trong danh sách đối số. `:nth-child()` và `:nth-last-child()` tính chính lớp giả đó và cộng thêm độ ưu tiên cao nhất trong danh sách `of` nếu có. Với bộ chọn lồng như `& .link`, thay `&` bằng danh sách bộ chọn cha trong `:is()`. Ví dụ, dùng `:is(#app, .panel) .link` cho quy tắc lồng dưới `#app, .panel`.

## Hiểu độ ưu tiên trong ngữ cảnh

Độ ưu tiên so sánh bộ chọn của các khai báo cùng nguồn, cùng mức độ quan trọng và cùng lớp cascade, khớp với cùng một phần tử. Độ gần phạm vi và thứ tự mã nguồn có thể phân định khi bằng nhau. Dùng công cụ dành cho nhà phát triển của trình duyệt để xem toàn bộ cascade của một phần tử, bao gồm cả kiểu nội tuyến.
