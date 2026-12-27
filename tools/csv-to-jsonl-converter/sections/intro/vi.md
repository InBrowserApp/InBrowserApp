## Cách chuyển CSV sang JSON Lines

Dán một vùng bảng tính hoặc mở tệp CSV hay TSV mã hóa UTF-8. Kiểm tra dấu phân cách được phát hiện trong phần xem trước. Theo mặc định, hàng đầu cung cấp các khóa JSON. Mỗi tiêu đề phải riêng biệt và không trống. Nếu tệp bắt đầu bằng dữ liệu, hãy tắt tùy chọn hàng đầu để tạo các khóa như `column1` và `column2`.

Mỗi bản ghi dữ liệu trở thành một đối tượng JSON riêng. Các dòng trống được bỏ qua, còn ô trống vẫn là chuỗi rỗng. Đặt trường chứa dấu phân cách hoặc dấu xuống dòng trong dấu ngoặc kép. Dấu xuống dòng trong trường có ngoặc kép trở thành chuỗi thoát như `\n`, giữ đối tượng trên một dòng. Việc chuyển đổi chạy cục bộ trong trình duyệt.

## Ví dụ với mã sản phẩm

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Khi bật nhận diện giá trị, số lượng trở thành số. Số không ở đầu giúp mỗi mã sản phẩm được giữ dưới dạng văn bản.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Tắt nhận diện cho số tài khoản và các mã định danh khác. Theo mặc định, mọi giá trị đều là chuỗi. Tính năng nhận diện nhận biết số JSON và các giá trị viết thường `true`, `false`, `null`, kể cả trong trường CSV có ngoặc kép. Trình chuyển đổi ghi trực tiếp số, nhưng một số trình đọc làm tròn số nguyên lớn. Ngày tháng, số thập phân dùng dấu phẩy và giá trị có khoảng trắng ở hai đầu vẫn là văn bản.

## Khi nào dùng JSONL hoặc NDJSON

[JSON Lines](https://jsonlines.org/) và NDJSON dùng dấu xuống dòng để phân cách bản ghi. Các công cụ nhập hàng loạt như BigQuery có thể đọc từng đối tượng. Tệp UTF-8 tải xuống không có dấu thứ tự byte và kết thúc bằng dấu xuống dòng. Bản sao và tệp tải xuống chứa mọi bản ghi ngay cả khi phần xem trước bị rút gọn.

Dùng [trình xem JSONL](../jsonl-viewer/) để kiểm tra từng bản ghi. Với API yêu cầu một mảng duy nhất, chọn [CSV sang JSON](../csv-to-json-converter/). Để đưa bản ghi trở lại bảng tính, dùng [JSONL sang CSV](../jsonl-to-csv-converter/).
