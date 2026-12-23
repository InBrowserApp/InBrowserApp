## Cách chuyển CSV sang XML

Dán vùng bảng tính hoặc mở tệp CSV hay TSV UTF-8. Đối chiếu dấu phân cách phát hiện được với bản xem trước. Giữ tùy chọn tiêu đề nếu hàng đầu chứa tên cột. Nếu không, hàng đầu thành dữ liệu và cột được gọi là `column1`, `column2` và tiếp theo.

Phần tử gốc bao quanh tài liệu; mỗi hàng dữ liệu thành phần tử con. Với danh mục sản phẩm, đổi `rows` thành `catalog` và `row` thành `product`. Tiêu đề `sku,title` và bản ghi `001,"Tea & coffee, 2 kg"` tạo XML sau.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Tên cột đặc biệt được xử lý thế nào?

Tiêu đề duy nhất như `sku` trở thành tên phần tử. Nếu có tiêu đề trống, trùng hoặc không theo quy tắc tên được hỗ trợ, mọi giá trị dùng phần tử field, ví dụ `<field name="Unit price">12.50</field>`. Điều này giữ cách viết và thứ tự cột. Đổi tên tiêu đề trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/) nếu công cụ nhập cần thẻ cụ thể.

## Chuẩn bị nhập

Giá trị giữ dạng văn bản. Ô trống tạo phần tử rỗng. Đặt trường chứa dấu phân cách hoặc xuống dòng trong dấu nháy và nhân đôi dấu nháy bên trong. Dòng trống bị bỏ qua; mọi bản ghi phải có cùng số trường.

Chuyển đổi chạy trên thiết bị. Đầu vào tối đa 256 KiB, 100 cột và 50.000 ô; đầu ra XML tối đa 2 MiB. Nếu cần lược đồ cụ thể, kiểm tra bằng [trình xác thực XML Schema](/vi/tools/xml-schema-validator/). Để trích hàng từ tài liệu có sẵn, dùng [công cụ XML sang CSV](/vi/tools/xml-to-csv-converter/).
