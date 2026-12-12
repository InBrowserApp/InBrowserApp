## Cách so sánh hai sổ làm việc Excel

Chọn tệp cũ trong **Sổ làm việc gốc** và phiên bản mới trong **Sổ làm việc đã cập nhật**. Việc so sánh bắt đầu tự động. Công cụ kiểm tra các trang tính cùng tên, kể cả trang tính ẩn, và so sánh các ô cùng địa chỉ. Bạn có thể dùng tệp XLSX và XLSM mà không cần tải lên.

Lọc báo cáo theo trang tính hoặc loại thay đổi. Chọn **Tải báo cáo CSV đầy đủ** để xuất mọi khác biệt, kể cả những khác biệt nằm ngoài bộ lọc hiện tại. CSV tách công thức khỏi giá trị đã lưu và thêm dấu nháy đơn trước văn bản công thức để bảng tính đọc dưới dạng văn bản.

## Tìm công thức thay đổi ngay cả khi tổng không đổi

Hãy thử ví dụ ngân sách. Trong `Budget!B4`, công thức gốc là `=SUM(B2:B3)` và công thức cập nhật là `=B2+B3`. Cả hai đều cho kết quả `1500`, nhưng công thức đã thay đổi. Nếu công thức giữ nguyên mà kết quả đã lưu thay đổi, báo cáo ghi nhận thay đổi giá trị. Ô có cả hai thay đổi được tính một lần là thay đổi công thức.

Tệp Excel có thể chứa kết quả đã lưu từ lần tính cuối. Công cụ đọc kết quả đó mà không tính lại công thức. Nếu kết quả bị thiếu hoặc đã cũ, hãy tính lại và lưu các sổ làm việc trong Excel trước khi so sánh lại. Khi Excel lưu một công thức một lần cho một vùng ô, văn bản như `"Q1"` trong công thức có thể bị nhầm là tham chiếu ô. Hãy kiểm tra các thay đổi ngoài dự kiến trong những công thức dùng chung này bằng Excel.

## Điều gì xảy ra khi hàng hoặc trang tính di chuyển?

Thứ tự trang tính không ảnh hưởng. Trang tính được đổi tên xuất hiện thành một trang bị xóa và một trang được thêm. Mỗi trang được liệt kê một lần. Công cụ chỉ so sánh các ô trên trang tính có trong cả hai tệp. Chèn một hàng có thể làm thay đổi nhiều địa chỉ. Với bảng được sắp xếp khác nhau trong mỗi tệp, hãy dùng [So sánh tệp Excel và CSV](../compare-excel-csv/) để khớp bản ghi theo ID.

## Phép so sánh bao gồm những gì?

Báo cáo so sánh giá trị được lưu và kiểu của chúng, bao gồm số và văn bản, cùng với biểu thức công thức. Dấu ngoặc kép phân biệt văn bản với số trong bản xem trước. Ngày tháng xuất hiện dưới dạng số sê-ri Excel bên dưới. Định dạng, biểu đồ, nhận xét, macro, trạng thái hiển thị trang tính và thay đổi bố cục nằm ngoài phạm vi so sánh. Phải mở khóa tệp được bảo vệ bằng mật khẩu trước. Mở một trong hai phiên bản trong [Trình xem XLSX](../xlsx-viewer/) để kiểm tra bố cục.
