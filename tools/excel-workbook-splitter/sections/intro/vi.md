## Cách tách trang tính Excel thành các tệp riêng

Chọn sổ làm việc `.xlsx` trên thiết bị. Kiểm tra tên trang tính và phạm vi đã sử dụng, rồi chọn các thẻ cần dùng. Một thẻ được chọn sẽ tải xuống thành một tệp XLSX. Nhiều thẻ tải xuống trong một ZIP với sổ làm việc riêng cho mỗi trang. Ví dụ, chọn January và February sẽ tạo `January.xlsx` và `February.xlsx`.

Mỗi tệp có một trang tính hiển thị với tên thẻ gốc. Công cụ điều chỉnh tên tệp chứa ký tự bị cấm hoặc trùng nhau. Sổ làm việc gốc vẫn ở trên thiết bị và không thay đổi.

## Công thức được xử lý thế nào?

Mỗi sổ làm việc mới chứa giá trị ô đã lưu. Công thức tham chiếu đến thẻ khác giữ kết quả được lưu gần nhất, nên bạn có thể chia sẻ bản tóm tắt mà không cần trang nguồn. Bản thân công thức bị loại bỏ. Trình duyệt không tính lại sổ làm việc. Nếu thiếu kết quả, các ô đó sẽ trống. Hãy tính lại và lưu trong Excel trước khi tách nếu cần cập nhật giá trị.

## Cần kiểm tra gì trước khi chia sẻ?

Ban đầu chỉ các trang tính hiển thị được chọn. Trang tính ẩn hoặc ẩn hoàn toàn sẽ hiển thị nếu bạn chọn xuất. **Các hàng và cột ẩn được bao gồm.** Hãy kiểm tra dữ liệu xuất, kể cả kết quả đã lưu từ trang khác, trước khi gửi.

Văn bản, số, ngày tháng, định dạng số thông dụng và ô gộp được giữ lại. Màu sắc, phông chữ, biểu đồ, hình ảnh, nhận xét, liên kết và cài đặt sổ làm việc không được giữ. Công cụ chấp nhận sổ làm việc XLSX không mã hóa. Với tệp cũ, hãy dùng [chuyển XLS sang XLSX](../xls-to-xlsx-converter/) trước.

Để xuất một CSV cho mỗi trang, hãy dùng [công cụ xuất dữ liệu bảng tính](../spreadsheet-data-export/). Để chia một bảng theo số hàng hoặc kích thước, hãy dùng [công cụ tách CSV](../csv-splitter/).
