## Tạo Rust struct từ JSON

Dán phản hồi API hoặc mở tệp JSON UTF-8. Chọn tên kiểu gốc, rồi sao chép mã Rust hoặc tải tệp `.rs`. Công cụ chạy trên thiết bị. Giá trị mẫu không có trong mã, nhưng các khóa gốc được đưa vào.

Với `{"userId":42,"active":true}`, struct có các trường `user_id: i64` và `active: bool`. Attribute `#[serde(rename = "userId")]` giữ khóa JSON. Các đối tượng lồng nhau có struct riêng.

## Giải tuần tự hóa phản hồi bằng Serde

Trong dự án Cargo, chạy `cargo add serde --features derive` và `cargo add serde_json`. Với tên gốc mặc định, dùng `serde_json::from_str::<Response>(text)` để phân tích chuỗi JSON. Xử lý `Result` được trả về trong ứng dụng.

Với mảng cấp cao nhất, `Response` là bí danh kiểu của `Vec`. Trong `[{"id":1,"name":"Ada"},{"id":2}]`, phần tử thứ hai bỏ tên. Trường trở thành `Option<String>`. Giá trị thiếu và null đều giải tuần tự hóa thành `None`, mặc định được tuần tự hóa thành `null`.

## Kiểm tra kiểu suy luận

Số nguyên dùng `i64` hoặc `u64` khi có thể. Số dấu phẩy động dùng `f64`, có thể làm tròn số thập phân. Kiểu hỗn hợp, mảng rỗng và trường chỉ thấy null có thể cần `serde_json::Value`. Số rất lớn có thể mất độ chính xác hoặc vượt phạm vi bộ phân tích. Kiểm tra thêm mẫu trước khi dựa vào kiểu được tạo. Nếu JSON không phân tích được, dùng [công cụ định dạng JSON](../json-formatter/) để kiểm tra.
