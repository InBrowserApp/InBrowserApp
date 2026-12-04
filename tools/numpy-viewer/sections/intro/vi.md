## Cách mở tệp NPY hoặc NPZ trực tuyến

Chọn hoặc thả tệp NumPy `.npy` hay `.npz`. Tệp NPY lưu một mảng, còn tệp NPZ là tệp nén ZIP chứa các mảng NPY. Dùng bộ chọn mảng để chuyển giữa các mảng có tên trong tệp NPZ, kể cả tệp nén được tạo bằng `numpy.savez_compressed`.

## Kiểm tra hình dạng, kiểu dữ liệu và giá trị của mảng

Hình dạng cho biết độ dài của từng trục. Ví dụ, `[6, 4]` nghĩa là sáu hàng và bốn cột. Kiểu dữ liệu (dtype) được hiển thị đúng như trong tệp. Dùng bản xem trước để kiểm tra một số giá trị, với chỉ số bắt đầu từ 0 và các giá trị mẫu theo thứ tự lưu trữ C hoặc Fortran đã khai báo.

## Các định dạng và kiểu dữ liệu được hỗ trợ

Trình xem đọc định dạng NPY phiên bản 1, 2 và 3, đồng thời xem trước số nguyên tiêu chuẩn, số dấu phẩy động, số phức, giá trị boolean và văn bản có độ dài cố định. Phần đầu mảng cũng cung cấp siêu dữ liệu cho mảng có cấu trúc và mảng đối tượng Python. Bản xem trước giá trị chạy cục bộ và chỉ dùng một phần giới hạn của mảng được chọn. Các đối tượng Python đã tuần tự hóa bằng pickle không được mở.

[Đặc tả định dạng NumPy NPY](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Tài liệu về tệp nén NumPy NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
