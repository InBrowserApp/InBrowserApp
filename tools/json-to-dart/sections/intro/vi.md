## Tạo model Dart cho Flutter

Dán phản hồi API hoặc mở tệp JSON UTF-8. Đặt tên kiểu gốc rồi sao chép mã vào dự án hoặc tải tệp `.dart`. Công cụ tạo mã trên máy của bạn và giữ nguyên các khóa JSON trong mã. Hãy kiểm tra khóa trước khi chia sẻ.

Với `{"user_id":42,"active":true}`, lớp có các trường final `int userId` và `bool active`. Factory `fromJson` đọc `user_id`, còn `toJson` ghi cùng khóa đó. Mỗi đối tượng lồng nhau có lớp riêng.

## Giải mã và mã hóa phản hồi

Mã Dart 3 được tạo dùng `dart:convert`, không cần cài gói hay chạy bước build. Với tên mặc định và chuỗi JSON trong `text`, hãy gọi các hàm hỗ trợ sau trong ứng dụng.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Với `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` là bí danh của `List<ResponseItem>`. Phần tử thứ hai thiếu name nên `name` trở thành `String?`. Trường bị thiếu có thể được ghi lại thành `null`.

## Kiểm tra kiểu được suy luận

Một mẫu không thể thể hiện mọi phản hồi API có thể có. Chuỗi, kể cả ngày tháng, vẫn là chuỗi. Danh sách rỗng và các giá trị không tương thích có thể dẫn đến `Object?`. Hãy kiểm tra mã định danh lớn và số tiền thập phân vì giải mã JSON có thể làm mất độ chính xác, nhất là trên web. Cân nhắc gửi mã định danh dưới dạng chuỗi.

Kiểm tra thêm ví dụ bằng [công cụ định dạng JSON](../json-formatter/) hoặc mô tả cấu trúc mong đợi bằng [công cụ tạo JSON Schema](../json-schema-generator/).
