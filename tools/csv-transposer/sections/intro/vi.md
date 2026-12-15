## Cách hoán đổi hàng và cột trong tệp CSV hoặc bảng tính

Khi bạn mở tệp CSV hoặc TSV, công cụ tự động hoán đổi hàng và cột. Nếu đã sao chép các ô từ Excel hoặc Google Sheets, hãy dán dữ liệu rồi chọn **Hoán đổi hàng và cột**. Hàng đầu tiên trở thành cột đầu tiên. Nếu danh sách chỉ có một cột, toàn bộ danh sách sẽ nằm trên một hàng. Thứ tự các giá trị vẫn như cũ và tệp gốc vẫn nằm trên thiết bị của bạn.

Ví dụ, báo cáo bán hàng dưới đây có ba hàng và bốn cột.

```csv
Sản phẩm,Tháng 1,Tháng 2,Tháng 3
Trà,18,21,16
Cà phê,24,19,25
```

Sau khi chuyển vị, mỗi tháng nằm trên một hàng riêng. Bảng kết quả có bốn hàng và ba cột.

```csv
Sản phẩm,Trà,Cà phê
Tháng 1,18,24
Tháng 2,21,19
Tháng 3,16,25
```

## Công cụ xử lý tiêu đề, dấu ngoặc kép và ô bị thiếu như thế nào?

Mỗi ô di chuyển cùng hàng của nó, kể cả ô chứa tiêu đề hoặc giá trị trùng lặp. Dấu phân cách và ký tự xuống dòng trong trường được bao bằng dấu ngoặc kép vẫn nằm trong cùng một ô. Hai dấu ngoặc kép liên tiếp (`""`) bên trong trường này sẽ hiển thị thành một dấu ngoặc kép. Công cụ thêm ô trống vào bên phải các hàng ngắn hơn để mọi hàng có cùng số ô với hàng dài nhất. Toàn bộ bảng sau khi chuyển vị có thể chứa tối đa 1.000.000 ô, kể cả các ô trống được thêm vào.

Nếu số cột trong bản xem trước không đúng, hãy tự chọn dấu phân cách. Bạn có thể chọn dấu phẩy, tab, dấu chấm phẩy hoặc dấu gạch đứng. Với vùng ô sao chép từ bảng tính, hãy chọn **Tab**. Bạn có thể mở tệp UTF-8 hoặc tệp UTF-16 có dấu thứ tự byte (BOM). Nếu muốn lọc hàng hoặc sắp xếp lại một số cột trước khi chuyển vị, hãy mở [Trình chỉnh sửa CSV](/vi/tools/csv-editor/).

## Sao chép bảng hoặc tải tệp xuống

Khi bạn chọn **Sao chép bảng**, công cụ dùng ký tự tab để phân cách các ô, giúp bạn dán dữ liệu vào bảng tính. Trong bản sao, công cụ thêm dấu nháy đơn (`'`) trước các mã như `00123` và các giá trị bắt đầu bằng `=`, `+`, `-` hoặc `@` để ứng dụng bảng tính đọc chúng dưới dạng văn bản.

Tải tệp CSV hoặc TSV xuống để giữ nguyên giá trị của từng trường, kể cả các số 0 ở đầu. Khi mở tệp, ứng dụng bảng tính có thể hiểu một số giá trị là ngày tháng, số hoặc công thức. Nếu dữ liệu đến từ nguồn không đáng tin cậy, hãy nhập dưới dạng văn bản. Để tạo sổ làm việc Excel, hãy mở tệp vừa tải xuống bằng [Trình chuyển đổi CSV / TSV sang XLSX](/vi/tools/csv-to-xlsx-converter/).
