## Chuyển đổi chữ cái và số cột Excel

Nhập nhãn cột như `AA`, số như `27` hoặc tham chiếu ô như `$AA$12`. Cả ba đều chỉ cùng một cột. Dán nhiều mục để chuyển đổi theo thứ tự. Sao chép kết quả cần dùng để dán vào bảng tính, mỗi hàng một giá trị.

Ví dụ, `Z AA 52 $BC$7` cho chữ cái cột **Z, AA, AZ, BC** và số cột **26, 27, 52, 55**. Công cụ giữ lại các mục trùng lặp và bỏ qua số hàng khi tính cột. Hãy dùng từng tham chiếu riêng lẻ, không kèm tên trang tính hoặc phạm vi.

## Tại sao AA đứng sau Z?

Excel gán các giá trị từ 1 đến 26 cho A đến Z. Mỗi vị trí bên trái có giá trị gấp 26 lần vị trí bên phải. Ví dụ, `BC = 2 × 26 + 3 = 55`. Để chuyển số trở lại thành chữ cái, hãy trừ một trước khi lấy phần dư của phép chia cho 26. Nhờ đó phần dư bằng 0 biểu thị A.

Trang tính Excel hiện đại có các cột từ **A đến XFD** (1 đến 16384) và tối đa 1048576 hàng. Trong Excel, `=COLUMN(BC7)` trả về 55.

## Số cột và chỉ số bắt đầu từ 0

Excel đánh số cột đầu tiên là 1. Nhiều ngôn ngữ lập trình đánh số phần tử đầu tiên của mảng là 0, vì vậy BC có chỉ số 54 trong hàng bắt đầu từ A. Nếu vùng chọn bắt đầu ở cột sau đó, hãy trừ số cột đầu tiên của vùng chọn.

Dùng [trình xem Excel](/tools/xlsx-viewer/) để kiểm tra sổ làm việc hoặc [trình chỉnh sửa CSV](/tools/csv-editor/) để xem thứ tự trường trong tệp dữ liệu.
