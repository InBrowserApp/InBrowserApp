## Cách đổi dấu phân cách trong CSV mà không tách ô

Dán một bảng hoặc mở tệp CSV, TSV hay tệp văn bản. Kiểm tra dấu phân cách đầu vào và số cột. Nếu tệp dùng dấu phẩy làm dấu thập phân hoặc chứa nhiều loại dấu câu, hãy tự chọn dấu phân cách đầu vào. Tính năng tự động nhận diện có thể đoán sai, nhất là khi bảng chỉ có một hàng hoặc một cột. Với tệp TSV, công cụ mặc định dùng tab, trừ khi tệp có chỉ dẫn khác về dấu phân cách hoặc bạn tự chọn dấu khác.

Chọn dấu phân cách đầu ra theo yêu cầu của ứng dụng sẽ nhập dữ liệu. Ở chế độ tự động, công cụ chuyển CSV phân cách bằng dấu phẩy sang TSV. Nếu đầu vào dùng tab, dấu chấm phẩy hoặc dấu gạch đứng, đầu ra sẽ dùng dấu phẩy. Bạn có thể sao chép văn bản đã chuyển đổi hoặc tải tệp xuống. Dữ liệu được xử lý ngay trong trình duyệt của bạn.

## Đổi dấu chấm phẩy thành dấu phẩy trong tệp xuất từ Excel

Theo một số thiết lập vùng, Excel dùng dấu phẩy làm dấu thập phân và dấu chấm phẩy để phân cách các cột. Ví dụ, hàng `001;"Lee, Sam";12,50` sẽ trở thành `001,"Lee, Sam","12,50"` trong tệp CSV phân cách bằng dấu phẩy. Tên và giá vẫn nằm trọn trong hai ô riêng biệt. Nếu tự thay toàn bộ dấu phẩy hoặc dấu chấm phẩy, bạn có thể vô tình làm thay đổi giá trị trong ô.

Công cụ giữ nguyên hàng đầu tiên, các trường trống, dòng trống và ký tự xuống dòng trong các ô có nội dung đặt trong ngoặc kép. Với trường được bao bằng dấu ngoặc kép, công cụ ghi mỗi dấu ngoặc kép bên trong nội dung thành hai dấu liên tiếp. Công cụ cũng có thể đặt nội dung ô trong ngoặc kép nếu có dấu phân cách thông dụng khác hoặc khoảng trắng ở đầu hay cuối. Số, ngày tháng và công thức được giữ ở dạng văn bản trong quá trình chuyển đổi.

## Những điều cần kiểm tra trước khi nhập dữ liệu

Tệp tải xuống dùng bảng mã UTF-8. Nếu tệp bắt đầu bằng một chỉ dẫn của Excel như `sep=;`, công cụ sẽ dùng chỉ dẫn này để xác định dấu phân cách đầu vào rồi loại bỏ dòng đó khỏi kết quả. Với tệp đầu vào, hãy dùng UTF-8 hoặc UTF-16 có dấu thứ tự byte (BOM). Đầu ra phân cách bằng tab dùng quy tắc đặt dấu ngoặc kép của CSV, vì vậy hãy kiểm tra xem ứng dụng nhập dữ liệu có hỗ trợ các trường đặt trong ngoặc kép hay không.

Khi mở tệp văn bản, ứng dụng bảng tính có thể bỏ các số 0 ở đầu hoặc tính giá trị của công thức. Hãy nhập mã định danh dưới dạng văn bản và kiểm tra các giá trị từ nguồn không đáng tin cậy trước khi mở trong bảng tính. Để sửa từng ô, hãy dùng [Trình chỉnh sửa CSV](/vi/tools/csv-editor/). Để tạo sổ làm việc Excel, hãy dùng [Trình chuyển đổi CSV / TSV sang XLSX](/vi/tools/csv-to-xlsx-converter/). Nếu chỉ có một danh sách, hãy dùng công cụ [Chuyển đổi danh sách phân tách bằng dấu phẩy](/vi/tools/comma-separated-list-converter/).
