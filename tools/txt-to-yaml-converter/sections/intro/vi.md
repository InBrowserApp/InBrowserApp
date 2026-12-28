## Chuyển một cột văn bản thành danh sách YAML

Dán một cột tên, mã sản phẩm hoặc dữ liệu thử nghiệm, hoặc mở tệp TXT UTF-8. Chế độ mặc định tạo một dãy YAML với một chuỗi cho mỗi dòng không trống. Thứ tự, các mục trùng lặp và khoảng trắng trong từng dòng, kể cả ở hai đầu, đều được giữ nguyên.

Ví dụ, hãy dán ba dòng sau.

```text
001
true
North: blue
```

Trình đọc YAML sẽ thấy ba chuỗi tương đương với `["001", "true", "North: blue"]`. Công cụ thêm dấu ngoặc kép khi cần để giữ các số 0 ở đầu, giữ `true` là văn bản và ngăn dấu hai chấm tạo khóa. Bạn có thể sao chép kết quả vào tệp cấu hình hoặc tải xuống dưới dạng `.yaml`.

## Giữ nguyên một thông điệp hoặc mẫu

Chọn tùy chọn một chuỗi cho mẫu email, ghi chú phát hành hoặc một đoạn văn. Toàn bộ đầu vào trở thành một giá trị YAML. Dòng trống và ký tự xuống dòng cuối cùng đều có ý nghĩa. Cả hai chế độ đều chuẩn hóa kiểu xuống dòng của Windows và Mac cũ thành LF.

## Nếu văn bản đã có khóa thì sao?

Công cụ này coi mỗi dòng là dữ liệu và không suy ra cấu trúc cấu hình từ dấu câu. Để giữ các khóa và giá trị hiện có, hãy dùng [công cụ chuyển JSON sang YAML](/vi/tools/json-to-yaml-converter/), [công cụ chuyển TOML sang YAML](/vi/tools/toml-to-yaml-converter/) hoặc [công cụ chuyển .env](/vi/tools/env-converter/).
