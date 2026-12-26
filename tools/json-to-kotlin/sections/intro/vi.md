## Tạo lớp dữ liệu Kotlin từ JSON

Dán đối tượng hoặc mảng JSON, hoặc mở tệp UTF-8. Chọn tên kiểu gốc, sau đó sao chép mã Kotlin hoặc tải tệp `.kt`. Công cụ chạy trong trình duyệt. Mã có chứa tên thuộc tính, vì vậy hãy kiểm tra trước khi chia sẻ.

Với `{"user_id":42,"active":true}`, công cụ tạo lớp dữ liệu `@Serializable` có `val userId: Long` và `val active: Boolean`. Chú thích `@SerialName("user_id")` giữ nguyên khóa JSON. Các đối tượng lồng nhau có lớp riêng.

## Giải mã phản hồi API

Bật plugin trình biên dịch tuần tự hóa Kotlin và thêm thư viện `kotlinx-serialization-json`. Với tên kiểu mặc định và chuỗi JSON trong `text`, hãy dùng biểu thức sau trong ứng dụng.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Với mảng ở cấp cao nhất, `Response` là bí danh kiểu của một danh sách. Trong `[{"id":1,"name":"Ada"},{"id":2}]`, bản ghi thứ hai thiếu khóa name nên lớp phần tử dùng `val name: String? = null`. Nếu mọi bản ghi đều có khóa nhưng một số giá trị là null, thuộc tính có thể nhận null nhưng không có giá trị mặc định.

## Kiểm tra các kiểu được suy luận

Một mẫu không thể chứng minh trường nào bắt buộc. Chuỗi vẫn là chuỗi, kể cả ngày tháng. Số nguyên nằm trong phạm vi 64 bit có dấu dùng `Long`. Số thập phân có thể dùng `Double`, dẫn đến làm tròn. Hãy kiểm tra độ chính xác trước khi dùng cho tiền. Mảng rỗng, kiểu hỗn hợp và số ngoài phạm vi hỗ trợ có thể cần `JsonElement`.

Dùng [công cụ tạo JSON Schema](../json-schema-generator/) để mô tả dữ liệu riêng hoặc [tạo lớp Java](../json-to-java/) cho Jackson.
