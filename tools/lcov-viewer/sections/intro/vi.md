## Cách đọc báo cáo lcov.info

Mở tệp văn bản LCOV từ lần chạy kiểm thử trên máy hoặc tệp tạo tác CI. Ví dụ, dự án JavaScript dùng Istanbul có thể ghi vào `coverage/lcov.info`. Trình xem đọc trong trình duyệt mà không lấy tệp mã nguồn. Tìm đường dẫn hoặc chỉ hiển thị tệp có dòng chưa được thực thi. Sao chép số dòng vào nhận xét đánh giá và mở đúng phiên bản trong trình chỉnh sửa.

## Dòng được bao phủ được tính thế nào?

Bản ghi `SF:` bắt đầu một tệp mã nguồn. Trong `DA:5,0`, số đầu là số dòng, số thứ hai là số lần thực thi: dòng 5 chưa từng chạy. Số lần dương tính là một dòng được bao phủ, dù chạy hàng nghìn lần. Khoảng `5-6, 9` nghĩa là dòng 5, 6 và 9 chưa chạy.

Ví dụ bao phủ lần lượt 3 trong 6 dòng, 3 trong 4 và 2 trong 2 ở ba tệp. Độ bao phủ tổng là 8 ÷ 12 ≈ 66,67%; mỗi dòng được báo cáo có trọng số bằng nhau. Lấy trung bình ba tỷ lệ tệp cho 75% và làm độ bao phủ bị đánh giá cao.

## Vì sao kết quả có thể khác CI?

Chỉ các dòng trong bản ghi `DA:` được tính; tệp không có chúng bị bỏ qua. Mục lặp cùng đường dẫn và dòng chỉ tính một lần, và bất kỳ lần chạy trúng nào đều tính là được bao phủ. Đường dẫn viết khác nhau vẫn tách biệt. Hãy dùng cùng phiên bản mã nguồn; phiên bản hoặc tổng kiểm không khớp sẽ dừng phép tính.

Chế độ xem không gồm độ bao phủ hàm và nhánh. Thực thi một dòng không chứng minh mọi điều kiện đã được kiểm thử hay kiểm thử đã đạt. Để xem kiểm thử thất bại và bị bỏ qua, mở kết quả tương ứng trong [trình xem JUnit XML](/vi/tools/junit-xml-viewer/).
