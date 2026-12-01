## Phân tích tiêu đề bộ nhớ đệm HTTP

Sao chép tiêu đề phản hồi của một yêu cầu từ thẻ Network trong công cụ dành cho nhà phát triển của trình duyệt. Bạn cũng có thể dùng kết quả từ `curl -I` nếu điểm cuối xử lý HEAD và GET nhất quán. Dán mỗi tiêu đề trên một dòng. Bạn có thể bỏ qua dòng trạng thái HTTP. Nếu văn bản chứa một chuỗi phản hồi HTTP, công cụ dùng phản hồi cuối cùng. Văn bản được xử lý trong trình duyệt của bạn.

## So sánh thời hạn bộ nhớ đệm của trình duyệt và CDN

Với `Cache-Control: public, max-age=300, s-maxage=3600`, phản hồi trong bộ nhớ đệm của trình duyệt được coi là mới trong năm phút. Với bộ nhớ đệm dùng chung như CDN hay proxy, thời hạn là một giờ vì `s-maxage` được ưu tiên. Nếu cả hai chỉ thị về thời hạn đều không áp dụng, công cụ tính chênh lệch giữa `Expires` và `Date` khi có đủ hai giá trị.

Thời hạn được tính từ lúc tạo phản hồi, vì vậy một phần thời gian có thể đã trôi qua khi phản hồi đến tay bạn. Xem `Age` để biết tuổi của phản hồi do bộ nhớ đệm phía trước báo cáo. Các tiêu đề mô tả chính sách lưu vào bộ nhớ đệm. Để biết phản hồi có được lấy từ bộ nhớ đệm hay không, hãy kiểm tra tiêu đề phản hồi hoặc nhật ký của CDN. Phương thức yêu cầu, trạng thái phản hồi, quyền truy cập và cấu hình CDN cũng có thể ảnh hưởng đến việc lưu.

## Hiểu cách lưu và xác thực lại phản hồi

`no-store` yêu cầu bộ nhớ đệm không lưu phản hồi. `private` chỉ cho phép lưu trong bộ nhớ đệm của từng người dùng. `no-cache` yêu cầu kiểm tra trước khi dùng lại. Bộ nhớ đệm có thể dùng `ETag` hoặc `Last-Modified` để gửi yêu cầu có điều kiện. Nếu nội dung không đổi, máy chủ có thể trả về `304 Not Modified`. Khi `private` hoặc `no-cache` liệt kê tên các trường trong dấu ngoặc kép, bộ nhớ đệm hỗ trợ cú pháp này có thể lược bỏ những trường đó. Công cụ phân tích phản hồi với đầy đủ các trường.

`Vary` cho bộ nhớ đệm biết các tiêu đề yêu cầu nào dùng để phân biệt các biến thể của phản hồi. Ví dụ, `Vary: Accept-Encoding` tách các phản hồi theo kiểu mã hóa mà máy khách chấp nhận. Với `Vary: *`, bộ nhớ đệm không thể chọn một phản hồi đã lưu bằng cách đối chiếu giá trị tiêu đề của yêu cầu sau. Xem [hướng dẫn về bộ nhớ đệm HTTP của MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) và [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
