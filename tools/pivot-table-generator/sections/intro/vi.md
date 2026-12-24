## Cách tạo PivotTable từ CSV

Dán các ô từ Excel hoặc Google Trang tính gồm cả hàng tiêu đề, hoặc mở tệp CSV hay TSV UTF-8. Đặt tên khác nhau cho từng cột. Nếu cột không đúng, hãy chọn dấu phân cách rõ ràng. Với sổ làm việc, hãy [xuất trang tính thành CSV](/vi/tools/spreadsheet-data-export/) trước.

Trong báo cáo bán hàng, chọn Vùng làm hàng và Mặt hàng làm cột. Chọn Tổng và dùng Số lượng làm giá trị. Nếu vùng Bắc có hai đơn trà 2 và 5, một đơn cà phê 3, hàng sẽ hiện trà 7, cà phê 3, tổng 10. Chọn Đếm hàng để đếm ba đơn. Để cột không đặt để có một kết quả mỗi vùng.

## Tổng và ô trống hoạt động thế nào

Mỗi tổng dùng bản ghi gốc. Ví dụ nhóm có giá trị 2 và 4, nhóm khác chỉ có 12 có trung bình chung là 6, tính bằng `(2 + 4 + 12) / 3`. Lấy trung bình hai trung bình nhóm sẽ cho kết quả sai là 7,5.

Đếm hàng gồm cả bản ghi có giá trị trống. Tổng, trung bình, nhỏ nhất và lớn nhất bỏ qua giá trị trống. Kết quả trống nghĩa là không có bản ghi đóng góp; số không là kết quả đã tính. Nhãn nhóm trống tạo nhóm riêng. Nhãn phân biệt hoa thường và nhóm theo thứ tự xuất hiện đầu tiên.

## Sao chép hoặc tải bản tóm tắt

Chọn dấu chấm hoặc dấu phẩy thập phân dùng trong số liệu. Trước tiên xóa dấu phân cách hàng nghìn, ký hiệu tiền tệ và đơn vị. Trung bình được làm tròn đến 12 chữ số có nghĩa. Sao chép bảng dạng văn bản phân cách tab hoặc tải CSV UTF-8. Tệp xuất chứa giá trị không có công thức; nhãn có thể bắt đầu công thức được thêm dấu nháy đơn.

Dữ liệu ở lại trong trình duyệt. Đầu vào tối đa 256 KiB, 100 cột và 50.000 ô. Nếu có quá nhiều nhóm, dùng trường ít chi tiết hơn hoặc lọc dữ liệu trong [trình chỉnh sửa CSV](/vi/tools/csv-editor/).
