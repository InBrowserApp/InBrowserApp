## Tạo lớp C# từ phản hồi JSON

Dán đối tượng hoặc mảng JSON, hoặc mở tệp JSON UTF-8. Chọn tên lớp gốc, rồi sao chép mã hoặc tải `Models.cs`. Việc tạo diễn ra trong trình duyệt. Tên thuộc tính xuất hiện trong mã nguồn, vì vậy hãy kiểm tra trước khi chia sẻ.

Ví dụ, `{"user_id":42,"isActive":true}` tạo thuộc tính `long` tên `UserId` và thuộc tính `bool` tên `IsActive`. Các attribute `JsonPropertyName` giữ khóa JSON ban đầu ngay cả khi tên C# cần thay đổi.

## Đọc dữ liệu bằng System.Text.Json

Thêm tệp đã tạo vào dự án .NET 8. Với tên lớp mặc định và chuỗi tên `json`, hãy giải tuần tự hóa như sau:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Mảng cấp cao nhất tạo một lớp tập hợp. Với `[{"id":1,"name":"Ada"},{"id":2}]`, công cụ kiểm tra cả hai bản ghi và cho phép `Name` là null vì bản ghi thứ hai bỏ trường này. Trong C#, thuộc tính thiếu và null tường minh đều có thể thành null.

## Kiểm tra các kiểu được suy luận

Chuỗi vẫn là chuỗi, kể cả ngày và mã định danh có số 0 ở đầu. Số nguyên thông thường dùng `long`, số thập phân phổ biến dùng `decimal`. Mảng rỗng, trường chỉ có null, giá trị không tương thích và số vượt độ chính xác hỗ trợ có thể tạo `JsonElement`. Đối chiếu các trường đó với tài liệu API.

Mẫu không thể xác định mọi trường bắt buộc hoặc giá trị tương lai. Hãy thử với nhiều phản hồi hơn trước khi dựa vào mô hình. Dùng [công cụ tạo JSON Schema](../json-schema-generator/) để mô tả dữ liệu riêng hoặc [JSON sang TypeScript](../json-to-typescript-zod/) cho ứng dụng web.
