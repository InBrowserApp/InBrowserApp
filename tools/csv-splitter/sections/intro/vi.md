## Tách tệp CSV theo hàng

Dùng trình tách CSV khi công cụ nhập chỉ chấp nhận một số hàng nhất định trong mỗi tệp. Chọn hoặc thả tệp CSV, nhập giới hạn tại **Số hàng dữ liệu mỗi tệp**, rồi chọn **Tách CSV**. Tải ZIP xuống và giải nén trước khi nhập lần lượt các tệp CSV được đánh số.

## Ví dụ với 2.500 hàng dữ liệu

Đặt giới hạn là 1.000 để tách `orders.csv` thành `orders-part-1.csv`, `orders-part-2.csv` và `orders-part-3.csv`. Các phần lần lượt chứa 1.000, 1.000 và 500 hàng dữ liệu. Mỗi phần cũng chứa hàng tiêu đề gốc, vì vậy bạn có thể nhập từng tệp riêng. Nếu công cụ nhập tính cả hàng tiêu đề vào giới hạn, hãy trừ một khỏi giới hạn đó trước khi tách.

## Hàng tiêu đề, ô nhiều dòng và định dạng tệp

Bản ghi đầu tiên là hàng tiêu đề. Các dòng trống và dấu xuống dòng trong trường được đặt trong dấu ngoặc kép được xử lý theo định dạng CSV. Địa chỉ giao hàng hoặc ghi chú gồm nhiều dòng trong một ô được đặt trong dấu ngoặc kép vẫn nằm trong cùng một hàng dữ liệu. Các giá trị như `00123` được giữ nguyên dưới dạng văn bản, dù sau đó bảng tính có thể hiển thị chúng dưới dạng số.

Trình tách giữ nguyên dấu phân cách và mã hóa nguồn cho tệp UTF-8 có hoặc không có dấu thứ tự byte (BOM), và tệp UTF-16 có BOM. CSV và ZIP được xử lý trong trình duyệt. Dùng [Trình chỉnh sửa CSV](../csv-editor/) để xem tiêu đề cột hoặc kiểm tra tệp trước khi tách, hoặc [ghép các tệp CSV](../join-csv-files/) để kết hợp các bảng dựa trên một cột khớp nhau.
