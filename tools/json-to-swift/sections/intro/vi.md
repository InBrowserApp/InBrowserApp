## Tạo struct Swift từ JSON

Dán đối tượng hoặc mảng JSON, hoặc mở tệp UTF-8. Đặt tên kiểu gốc rồi sao chép mã vào Xcode hoặc tải tệp `.swift`. Công cụ chạy trong trình duyệt. Mã tạo ra chứa các khóa JSON, nên hãy kiểm tra trước khi chia sẻ.

Với `{"user_id":42,"active":true}`, struct được tạo có `let userId: Int64` và `let active: Bool`. Enum `CodingKeys` ánh xạ `userId` tới `"user_id"`. Dùng chiến lược giải mã khóa mặc định để áp dụng ánh xạ cho các khóa gốc.

## Giải mã phản hồi API

Với tên mặc định và JSON nằm trong giá trị Foundation `Data` có tên `data`, hãy giải mã trong một hàm có thể ném lỗi.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Với `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` là bí danh kiểu cho một mảng. Bản ghi thứ hai không có tên nên struct phần tử dùng `let name: String?`. Cả khóa bị thiếu và `null` tường minh đều được giải mã thành `nil`. Khi mã hóa lại mô hình, các khóa này có thể bị bỏ qua.

## Kiểm tra các kiểu được suy luận

Một mẫu không thể chứng minh trường luôn có mặt. Ngày tháng vẫn là chuỗi. Số nguyên có dấu 64 bit dùng `Int64`. Số thập phân có thể bị làm tròn khi giải mã thành `Double`. Kiểm tra tiền và mã định danh lớn theo hợp đồng API. Mảng rỗng, giá trị hỗn hợp và trường chỉ có null có thể dùng kiểu `JSONValue` đi kèm. Số rất lớn có thể vượt giới hạn bộ giải mã.

Dùng [công cụ tạo JSON Schema](../json-schema-generator/) để mô tả riêng phản hồi hoặc [tạo data class Kotlin](../json-to-kotlin/) cho ứng dụng Android.
