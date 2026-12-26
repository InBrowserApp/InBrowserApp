## Cách tìm số bị thiếu trong một cột

Dán tối đa 100.000 mục từ Excel, bỏ tiêu đề cột, không cần sắp xếp. Dùng số nguyên không âm có tối đa 30 chữ số, không có tiền tố hay dấu phân cách hàng nghìn. Dấu phẩy tách hai mục nên hãy nhập một nghìn là `1000`. Công cụ kiểm tra từng số từ nhỏ nhất đến lớn nhất, gồm cả hai đầu. **Bắt đầu** và **Kết thúc** cho phép mở rộng phạm vi nhưng phải bao gồm mọi mục. Đầu bỏ trống được xác định từ danh sách.

## Ví dụ có số hóa đơn trùng nhau

Trong `0012, 0010, 0012, 0015`, các số thiếu là `0011`, `0013`, `0014`. Lần xuất hiện thứ hai của `0012` bị bỏ qua. Nếu bắt đầu từ `0009`, số này cũng có trong kết quả. Các số 0 ở đầu được giữ khi mọi mã dài bằng nhau và ít nhất một mã được thêm số 0 ở đầu cho đủ độ dài.

Sao chép mỗi số một dòng hoặc gộp các số liên tiếp thành khoảng như `0013–0014`. Khi thiếu hơn 50.000 số, công cụ tự động gộp. Đặt cột đích ở định dạng văn bản trước khi dán để giữ số 0 ở đầu và mã dài.

## Thiếu số có nghĩa là thiếu bản ghi không?

Hãy kiểm tra hồ sơ gốc vì số có thể đã được giữ chỗ hoặc hóa đơn đã bị hủy. Nếu mã có chữ cái hoặc cố ý bỏ qua một số giá trị, dùng [trình so sánh danh sách](../list-comparer/) với danh sách chuẩn đầy đủ. Nếu bước nhảy cố định khác 1, dùng [máy tính cấp số](../sequence-calculator/).
