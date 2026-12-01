## Cách xóa tham số theo dõi khỏi liên kết

Dán địa chỉ HTTP hoặc HTTPS vào **Liên kết cần làm sạch**. Để xử lý nhiều URL, nhập mỗi URL trên một dòng. Kết quả cập nhật khi bạn nhập và hiển thị số lượng cùng tên các tham số đã xóa. Chọn **Sao chép kết quả** để sao chép danh sách. Công cụ chỉnh sửa văn bản trong trình duyệt mà không mở liên kết.

## Những tham số theo dõi nào bị xóa?

Công cụ xóa thẻ chiến dịch phổ biến như `utm_source` và `utm_campaign`, mã lượt nhấp quảng cáo như `fbclid` và `gclid`, cùng một số mã chia sẻ trên các trang như YouTube, Instagram, Spotify và Bilibili. Ví dụ, `https://example.com/search?q=coffee&utm_source=newsletter#results` trở thành `https://example.com/search?q=coffee#results`. Từ khóa tìm kiếm và phần phân đoạn vẫn trỏ đến cùng kết quả.

## Những gì được giữ lại trong URL đã làm sạch?

Công cụ giữ nguyên đường dẫn, phần phân đoạn và cách viết, mã hóa, thứ tự của các tham số truy vấn được giữ lại. Các tham số này bao gồm dấu thời gian YouTube và tham số trang web chưa biết. URL có trường chữ ký phổ biến như `X-Amz-Signature` hoặc `sig` được giữ nguyên vì thay đổi truy vấn có thể làm mất quyền truy cập. Địa chỉ không được hỗ trợ và các dòng khác không trống vẫn giữ nguyên như đã nhập.
