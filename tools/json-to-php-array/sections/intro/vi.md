## Chuyển JSON thành mảng kết hợp trong PHP

Dán đối tượng hoặc mảng JSON, hoặc mở tệp JSON UTF-8. Việc chuyển đổi diễn ra trong trình duyệt. **Sao chép mảng** cung cấp biểu thức để dán sau phép gán như `$data =`. Thêm dấu chấm phẩy để hoàn tất câu lệnh. Mã tạo ra chứa các giá trị thực, vì vậy hãy kiểm tra dữ liệu riêng tư trước khi chia sẻ.

Ví dụ, `{"id":"007","roles":["editor"],"active":true}` tạo ra mảng PHP sau.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Tải tệp cấu hình hoặc dữ liệu kiểm thử

Chọn **Tải .php** để lưu `data.php`. Tệp bắt đầu bằng `<?php` và trả về mảng. Kiểm tra tệp, đặt cạnh tập lệnh rồi tải bằng `$data = require __DIR__ . '/data.php';`. Với phản hồi API trực tiếp, hãy giải mã JSON khi chạy bằng `json_decode($json, true)`.

## Cách PHP xử lý khóa và số

Đối tượng JSON trở thành mảng kết hợp, còn danh sách dùng chỉ số bắt đầu từ 0. Cả `{}` và `[]` đều trở thành `[]`. PHP chuyển khóa như `"8"` thành số nguyên `8` nhưng giữ `"08"` là chuỗi. Khi mã hóa kết quả lại thành JSON, một đối tượng có khóa số nguyên liên tiếp có thể trở thành danh sách.

Đầu ra dành cho PHP 7 64 bit trở lên. ID trong dấu ngoặc kép giữ các số 0 ở đầu. Giá trị thập phân và số mũ dùng số dấu phẩy động và có thể bị làm tròn. Dấu đô la, dấu ngoặc kép và dấu gạch chéo ngược trong chuỗi được thoát. Dùng [trình định dạng JSON](../json-formatter/) để kiểm tra đầu vào hoặc [chuyển JSON thành câu lệnh SQL INSERT](../json-to-sql-insert-converter/) cho dữ liệu kiểm thử cơ sở dữ liệu.
