## Xem tài liệu OpenAPI từ tệp trên máy

Mở tệp OpenAPI YAML hoặc JSON, hoặc dán nội dung tệp rồi chọn **Xem tài liệu**. Trình xem biến tài liệu OpenAPI 3.0 và 3.1 thành tài liệu tham khảo có thể tìm kiếm. Bạn có thể dùng công cụ để kiểm tra hợp đồng API khi phát triển, xem lại đặc tả được gửi cho mình hoặc tìm các trường mà một endpoint chấp nhận. Tài liệu nằm trong trình duyệt của bạn.

## Kiểm tra dữ liệu endpoint nhận và trả về

Chọn **Dùng mẫu**, sau đó chọn `GET /books/{id}`. Phần **Tham số** cho biết `id` là thành phần bắt buộc trong đường dẫn. Trong phần **Phản hồi**, mở rộng phản hồi `200` và chọn `Book` để xem schema có thể tái sử dụng. Với thao tác ghi, chọn `POST /books` rồi xem kiểu nội dung, schema và ví dụ có trong đặc tả ở phần **Nội dung yêu cầu**.

## Mở đặc tả được chia thành nhiều tệp

Trình xem theo các tham chiếu bên trong tài liệu, chẳng hạn `#/components/schemas/Book`. Nếu một tham chiếu trỏ đến tệp hoặc URL khác, hãy gộp các tệp đó thành một tài liệu OpenAPI rồi mở bản đã gộp. Bạn vẫn có thể xem những phần đặc tả đã có sẵn.
