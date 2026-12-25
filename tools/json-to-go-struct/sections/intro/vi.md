## Tạo Go struct từ JSON

Dán đối tượng hoặc mảng JSON, hoặc mở tệp trên thiết bị. Chọn tên kiểu được xuất như `User`. Sao chép khai báo vào package hoặc tải tệp mã nguồn Go hoàn chỉnh rồi điều chỉnh tên package. Việc xử lý diễn ra trong trình duyệt.

Ví dụ, `{"user_id":42,"active":true}` tạo các trường sau. Các thẻ giữ khóa JSON ban đầu khi Go đọc dữ liệu.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Mảng và trường thiếu được xử lý thế nào?

Công cụ xét mọi phần tử mảng và hợp nhất các trường đối tượng. Đối tượng lồng nhau dùng struct nội tuyến. Trường bị thiếu hoặc đôi khi là null dùng con trỏ nếu biết kiểu; trường bị thiếu còn có `omitempty`. Khi giải mã vào struct mới, cả trường thiếu và null đều có thể thành nil.

Số dùng `json.Number` để giữ chính xác ID lớn. Import `encoding/json`, gọi `Int64()` hoặc `Float64()` khi cần và kiểm tra lỗi. Chuỗi, kể cả ngày, vẫn là chuỗi.

## Cần kiểm tra gì?

Mảng rỗng, kiểu hỗn hợp và mẫu chỉ có null khiến một số kiểu không xác định, nên mã dùng `any` (Go 1.18 trở lên). Đối tượng có khóa không biểu diễn được dưới dạng thẻ, như khóa chứa dấu phẩy, dùng `map[string]any`. Với số bên trong `any`, dùng `Decoder.UseNumber()` để tránh làm tròn.

Đối chiếu kiểu suy luận với hợp đồng API. Một mẫu không đảm bảo trường nào là bắt buộc. Dùng [công cụ tạo JSON Schema](/vi/tools/json-schema-generator/) để khám phá schema.
