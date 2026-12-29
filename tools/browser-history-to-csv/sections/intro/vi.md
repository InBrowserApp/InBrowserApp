## Cách xuất lịch sử trình duyệt sang CSV

Dùng bản sao hồ sơ trình duyệt trên máy tính của chính bạn. Trước tiên tìm thư mục hồ sơ, sau đó thoát hoàn toàn trình duyệt trước khi sao chép cơ sở dữ liệu. Nếu không, các lượt truy cập gần đây có thể còn nằm trong nhật ký ghi trước riêng. Mở lại công cụ này và chọn bản sao.

- **Chrome hoặc Edge** — Tìm Profile Path tại `chrome://version` hoặc `edge://version`. Sao chép tệp tên `History` không có phần mở rộng trong thư mục đó.
- **Firefox** — Mở `about:support` và tìm thư mục hồ sơ. Sao chép `places.sqlite`. Chỉ lượt truy cập được xuất, không bao gồm dấu trang.

Với tệp JSON từ Google Takeout, dùng [chuyển lịch sử Chrome sang CSV](../chrome-history-to-csv-converter/). Với tệp HTML dấu trang đã xuất, dùng [chuyển dấu trang sang CSV](../bookmarks-to-csv-converter/).

## Mỗi hàng đại diện cho điều gì?

Mỗi lượt truy cập được ghi lại có một hàng, mới nhất ở đầu. Hai lượt vào cùng một trang tạo hai hàng. Tiêu đề lấy từ bản ghi trang và có thể đã thay đổi sau lượt truy cập. Lượt truy cập cho biết thời điểm mở trang, không cho biết thời gian ở lại.

Công cụ tính đến ngày bắt đầu khác nhau của Chromium và Firefox. Ví dụ `visited_utc` có thể là `2024-01-01T00:00:00.123456Z`. Nhập cột đó dưới dạng văn bản trong Excel để giữ đủ sáu chữ số thập phân. Nhóm theo `hostname` để đếm lượt truy cập từng máy chủ.

## Trước khi chia sẻ CSV

Cơ sở dữ liệu ở lại trong trình duyệt này. CSV chứa địa chỉ đầy đủ, có thể gồm từ khóa tìm kiếm, liên kết riêng tư hoặc thông tin tài khoản. Kiểm tra các cột `url` và `title` trong [trình sửa CSV](../csv-editor/) trước khi chia sẻ. Văn bản có thể bị hiểu là công thức bảng tính sẽ được thêm dấu nháy đơn ở đầu.
