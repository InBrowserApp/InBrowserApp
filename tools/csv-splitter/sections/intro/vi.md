## Tách tệp CSV theo kích thước hoặc số hàng

Chọn **Kích thước tệp** khi biểu mẫu tải lên giới hạn kích thước mỗi CSV. Chọn **Số hàng** khi công cụ nhập giới hạn số bản ghi. Chọn **Tách CSV**, tải ZIP xuống và giải nén các tệp được đánh số trước khi nhập theo thứ tự.

## Cách tách CSV thành các tệp không quá 5 MB

Đặt **Kích thước tối đa mỗi CSV** là `5` và chọn **MB**. Mỗi tệp giải nén có thể chứa tối đa 5.000.000 byte. Với giới hạn 500 KB, chọn **KB** và nhập `500`. Một KB bằng 1.000 byte. Giới hạn áp dụng cho mỗi CSV trước khi nén, nên bản thân ZIP có thể lớn hơn hoặc nhỏ hơn.

Mỗi phần đều có tiêu đề. Công cụ đếm số byte thực tế sau mã hóa, bao gồm dấu ngoặc kép, ký tự kết thúc dòng, dấu thứ tự byte và chỉ thị dấu phân cách nếu có. Khi bản ghi tiếp theo vượt giới hạn, công cụ bắt đầu tệp mới. Một ghi chú dài có thể khiến một phần có ít hàng hơn phần khác. Nếu bản ghi và tiêu đề không vừa trong phần trống, thông báo sẽ chỉ rõ hàng dữ liệu và số byte cần thiết. Hãy tăng giới hạn hoặc sửa hàng đó trước khi thử lại.

## Ví dụ với 2.500 hàng dữ liệu

Đặt giới hạn là 1.000 để tách `orders.csv` thành `orders-part-1.csv`, `orders-part-2.csv` và `orders-part-3.csv`. Các phần lần lượt chứa 1.000, 1.000 và 500 hàng dữ liệu. Mỗi phần cũng chứa hàng tiêu đề gốc, vì vậy bạn có thể nhập từng tệp riêng. Nếu công cụ nhập tính cả hàng tiêu đề vào giới hạn, hãy trừ một khỏi giới hạn đó trước khi tách.

## Hàng tiêu đề, ô nhiều dòng và định dạng tệp

Bản ghi đầu tiên là hàng tiêu đề. Các dòng trống và dấu xuống dòng trong trường được đặt trong dấu ngoặc kép được xử lý theo định dạng CSV. Địa chỉ giao hàng hoặc ghi chú gồm nhiều dòng trong một ô được đặt trong dấu ngoặc kép vẫn nằm trong cùng một hàng dữ liệu. Các giá trị như `00123` được giữ nguyên dưới dạng văn bản, dù sau đó bảng tính có thể hiển thị chúng dưới dạng số.

Trình tách giữ nguyên dấu phân cách và mã hóa nguồn cho tệp UTF-8 có hoặc không có dấu thứ tự byte (BOM), và tệp UTF-16 có BOM. CSV và ZIP được xử lý trong trình duyệt. Dùng [Trình chỉnh sửa CSV](../csv-editor/) để kiểm tra tiêu đề cột hoặc sửa bản ghi dài. Để gộp lại các phần, dùng [Gộp tệp CSV](../merge-csv-files/) và giữ các tệp theo thứ tự số.
