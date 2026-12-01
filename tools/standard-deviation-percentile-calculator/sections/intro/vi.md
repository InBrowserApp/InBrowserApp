## Tính độ lệch chuẩn và bách phân vị

Dán danh sách các giá trị quan sát vào ô **Tập dữ liệu**. Khi sao chép một cột từ bảng tính, hãy đặt mỗi giá trị trên một dòng để giữ dấu phân cách hàng nghìn. Nếu các số không có dấu phân cách hàng nghìn, hãy tách các giá trị bằng dấu cách hoặc dấu chấm phẩy. Giữ dấu trừ trước các giá trị âm. Chọn **Mẫu** hoặc **Tổng thể**, rồi nhập mức bách phân vị từ 0 đến 100.

Ví dụ, nhập năm giá trị `2`, `4`, `6`, `8` và `10`. Số trung bình và trung vị đều bằng `6`. Phương sai mẫu bằng `10` và độ lệch chuẩn mẫu xấp xỉ `3,1623`. Nếu chọn **Tổng thể**, phương sai bằng `8` và độ lệch chuẩn xấp xỉ `2,8284`. Bách phân vị thứ 90 bằng `9,2` trong cả hai trường hợp.

## Độ lệch chuẩn mẫu và độ lệch chuẩn tổng thể

Độ lệch chuẩn đo mức độ phân tán quanh số trung bình và có cùng đơn vị với dữ liệu gốc. Phương sai bằng bình phương độ lệch chuẩn. Để tính phương sai tổng thể, lấy tổng bình phương các độ lệch so với số trung bình chia cho số giá trị `n`. Để ước lượng phương sai tổng thể từ một mẫu, chia cho `n − 1`. Độ lệch chuẩn là căn bậc hai của phương sai. Nếu chỉ có một giá trị, độ lệch chuẩn tổng thể bằng 0. Độ lệch chuẩn mẫu cần ít nhất hai giá trị.

## Cách tính bách phân vị

Công cụ sắp xếp các giá trị rồi tính vị trí theo công thức `(n − 1) × p/100`, trong đó vị trí bắt đầu từ 0 và `p` là mức bách phân vị cần tìm. Nếu vị trí nằm giữa hai giá trị, công cụ dùng phép nội suy tuyến tính. Trong ví dụ trên, bách phân vị thứ 90 nằm ở vị trí `3,6`, tức là đi được 60% quãng đường từ `8` đến `10`, nên kết quả là `9,2`. Giá trị nhỏ nhất, trung vị và giá trị lớn nhất lần lượt là bách phân vị thứ 0, 50 và 100. Các cách tính khác có thể cho kết quả khác, nhất là với tập dữ liệu nhỏ.
