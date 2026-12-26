## Chuyển bảng rộng sang dạng dài

Báo cáo doanh số hàng tháng thường đặt mỗi tháng trong một cột riêng. Nhiều biểu đồ, cơ sở dữ liệu và công cụ phân tích cần một cột ngày và một cột giá trị. Khi chuyển từ dạng rộng sang dạng dài (unpivot), mỗi giá trị được đưa vào một hàng riêng cùng với các mã định danh tương ứng. Các giá trị không được cộng gộp.

Dán một vùng từ Excel hoặc Google Trang tính, hoặc mở tệp CSV hay TSV UTF-8. Đặt tên riêng cho mỗi cột trong hàng tiêu đề. Chọn các cột cần giữ, chẳng hạn sản phẩm và cửa hàng. Đổi tên hai cột mới nếu cần. Bản xem trước theo thứ tự hàng gốc, rồi đến thứ tự cột gốc.

## Ví dụ với hai tháng

Với tiêu đề `Sản phẩm,Tháng một,Tháng hai` và hàng `Trà,12,9`, hãy giữ cột Sản phẩm và đặt tên hai cột mới là Tháng và Doanh số. Các hàng đầu ra là `Trà,Tháng một,12` và `Trà,Tháng hai,9`. Mười sản phẩm và mười hai cột tháng tạo ra **120 hàng** khi bao gồm giá trị trống.

Tắt **Bỏ qua giá trị trống** để giữ các phép đo bị thiếu. Khi bật, ô trống bị loại bỏ nhưng số không vẫn được giữ. Với mã định danh có số không ở đầu, hãy nhập CSV đã tải xuống dưới dạng văn bản trong bảng tính. Công cụ thêm dấu nháy đơn trước các giá trị có thể là công thức khi xuất.

## Khi nào nên chuyển vị hoặc tạo bảng tổng hợp?

Dùng [công cụ chuyển vị CSV](../csv-transposer/) để đổi toàn bộ trục hàng và cột. Dùng [công cụ tạo bảng tổng hợp](../pivot-table-generator/) để tổng hợp các bản ghi dạng dài theo nhóm. Với sổ làm việc Excel, trước tiên hãy sao chép vùng dữ liệu hoặc [xuất trang tính sang CSV](../spreadsheet-data-export/).
