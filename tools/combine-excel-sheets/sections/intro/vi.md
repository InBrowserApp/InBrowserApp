## Cách gộp các trang tính Excel thành một

Mở sổ làm việc XLSX và chọn các tab cần nối. Kiểm tra số hàng và bản ghi đầu tiên của mỗi trang tính đã chọn. Bật tên trang tính nguồn nếu cần truy nguồn từng hàng, rồi tải sổ làm việc đã gộp.

Các hàng theo thứ tự tab ban đầu; bản ghi trùng vẫn được giữ lại. Để gộp các tệp riêng trước, dùng [Gộp tệp Excel](../merge-excel-files/). Để tách sổ làm việc thành các tệp riêng, dùng [Tách sổ làm việc Excel](../excel-workbook-splitter/).

## Điều gì xảy ra khi các cột khác nhau?

Hàng đầu tiên không trống của mỗi trang tính cung cấp tiêu đề. Nếu January có `ID, Item, Units` và February có `Item, ID, Region`, kết quả có `ID, Item, Units, Region`. Các cột cùng tiêu đề được căn khớp, trường thiếu để trống. Cột `source_sheet` tùy chọn xác định tab nguồn; hậu tố được thêm khi trùng tên.

Dùng một bảng mỗi tab với tiêu đề văn bản duy nhất. Khoảng trắng đầu và cuối được bỏ qua, nhưng `SKU` và `sku` là hai cột khác nhau. Xóa hàng tiêu đề thừa, bỏ gộp ô và đặt tên cho các cột chưa có tên. Hàng trống được bỏ qua. Bỏ chọn các tab tổng hợp để tránh đưa tổng số vào như bản ghi.

## Nội dung nào được lưu trong tệp tải xuống?

XLSX mới chứa giá trị và định dạng số. Công thức trở thành kết quả được lưu gần nhất. Nếu kết quả thiếu hoặc đã cũ, hãy tính toán lại và lưu trong Excel trước. Biểu đồ, kiểu, chú thích và liên kết không được giữ lại.

Các tab ẩn bị bỏ qua. **Các hàng và cột ẩn trên trang tính đã chọn sẽ hiển thị.** Kiểm tra kết quả trước khi chia sẻ. Sổ làm việc được xử lý cục bộ trong trình duyệt.
