## Tạo sơ đồ tổ chức từ Excel hoặc Google Sheets

Sắp xếp ba cột theo thứ tự **tên**, **tên quản lý trực tiếp** và **chức danh**. Bạn có thể bỏ trống chức danh. Sao chép các ô dữ liệu, bỏ qua dòng tiêu đề rồi dán đè lên ví dụ. Sơ đồ sẽ cập nhật ngay trong trình duyệt. Bạn cũng có thể nhập từng dòng và dùng dấu phẩy để phân cách các trường. Công cụ xử lý danh sách tên trên thiết bị của bạn.

Ví dụ, hãy bắt đầu bằng `Alex,,Giám đốc`. Ô trống ở giữa cho biết Alex là người đứng đầu. Thêm `Sam,Alex,Trưởng nhóm kinh doanh` vào dòng tiếp theo rồi nhập `Kim,Sam,Quản lý khách hàng` ở dòng dưới. Kim báo cáo trực tiếp cho Sam, còn Sam báo cáo trực tiếp cho Alex. Nếu một trường CSV có chứa dấu phẩy, hãy đặt trường đó trong dấu ngoặc kép như trong `"Lee, Sam",Alex,Kinh doanh`.

## Chỉ định người quản lý cho từng thành viên

Mỗi người quản lý cần có một dòng riêng. Tên trong cột quản lý phải khớp hoàn toàn với tên trên dòng đó, kể cả chữ hoa và chữ thường. Bạn có thể liệt kê người quản lý sau các thành viên trong nhóm. Những người có cùng quản lý trực tiếp sẽ xuất hiện theo thứ tự nhập.

Nếu hai người trùng tên, hãy thêm họ hoặc mã nhân viên để phân biệt. Khi ghi tên người đó ở cột quản lý, hãy dùng cùng cách viết. Chỉ để trống một ô trong cột quản lý. Sơ đồ có một người đứng đầu không cho phép quan hệ quản lý tạo thành vòng lặp hoặc một người có hai quản lý trực tiếp.

## Chọn PNG hay SVG?

Dùng PNG để chèn sơ đồ vào trang trình chiếu hoặc tin nhắn. SVG vẫn sắc nét khi phóng to nên phù hợp để in sơ đồ có chiều ngang lớn. Chọn **Kích thước thực** để đọc các nhãn nhỏ. Cả hai định dạng đều chứa toàn bộ sơ đồ, kể cả những nhánh nằm ngoài vùng xem trước.

Dùng [Trình chỉnh sửa CSV](/vi/tools/csv-editor/) để chuẩn bị danh sách thành viên. Nếu cần vẽ sơ đồ trong đó một người báo cáo cho nhiều quản lý, hãy dùng [Trình xem trước Mermaid](/vi/tools/mermaid-previewer/).
