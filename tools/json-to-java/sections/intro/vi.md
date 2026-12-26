## Tạo lớp Java từ phản hồi API

Dán đối tượng hoặc mảng JSON, hoặc mở tệp UTF-8. Đặt tên lớp public, rồi sao chép mã hoặc tải tệp `.java` tương ứng. Việc xử lý diễn ra trong trình duyệt. Mã chứa tên thuộc tính và kiểu suy luận, nên hãy kiểm tra tên trước khi chia sẻ.

Ví dụ, `{"user_id":42,"active":true}` tạo các trường public `Long userId` và `Boolean active`. `@JsonProperty("user_id")` của Jackson ánh xạ khóa gốc sang trường Java. Đối tượng lồng nhau thành lớp static trong cùng tệp.

## Đọc JSON bằng Jackson

Thêm Jackson Databind 2.x vào dự án. Với tên lớp mặc định và chuỗi tên `json`, dùng đoạn sau trong phương thức xử lý `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Mảng cấp cao nhất tạo lớp con `ArrayList`. Với `[{"id":1,"name":"Ada"},{"id":2}]`, cả hai bản ghi đóng góp vào lớp phần tử. `name` của phần tử thứ hai là null. Trường thiếu và null tường minh có thể có cùng giá trị Java.

## Kiểm tra kiểu suy luận

Chuỗi vẫn là chuỗi, kể cả ngày và ID có số 0 đầu. Số nguyên dùng `Long` hoặc `BigInteger`, số thập phân dùng `BigDecimal`. Mảng rỗng, trường chỉ có null và kiểu hỗn hợp có thể cần `JsonNode`. Đối chiếu với tài liệu API. Tên thuộc tính rỗng không được hỗ trợ.

Một mẫu không thể chứng minh trường nào bắt buộc. Dùng [công cụ tạo JSON Schema](../json-schema-generator/) để mô tả cấu trúc riêng hoặc [tạo kiểu TypeScript](../json-to-typescript-zod/) cho ứng dụng web.
