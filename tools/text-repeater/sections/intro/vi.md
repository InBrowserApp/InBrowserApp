## Lặp từ hoặc đoạn văn bản

Nhập văn bản một lần, đặt tổng số bản sao và chọn dấu phân cách giữa chúng. Kết quả cập nhật khi bạn nhập. Với `Go`, 3 bản sao và dấu cách, bạn sẽ nhận được `Go Go Go`. Số lượng 1 trả về văn bản ban đầu. Việc xử lý diễn ra trong trình duyệt của bạn.

## Nên chọn dấu phân cách nào?

- **Xuống dòng** đặt mỗi bản sao trên một dòng riêng. Lặp nhãn để điền một cột trong bảng tính hoặc dùng [Thêm số dòng](../add-line-numbers/) để đánh số các dòng.
- **Tab** đặt các bản sao của một từ trên cùng một hàng trong bảng tính.
- **Không có** nối trực tiếp các bản sao. Lặp `─` để tạo đường phân cách hoặc lặp emoji để kiểm tra cách nhãn xuống dòng.
- **Tùy chỉnh** dùng chính xác các ký tự bạn nhập. Với `A`, 3 bản sao và dấu phân cách `|`, kết quả là `A|A|A`.

Dấu cách và ký tự xuống dòng trong đầu vào được giữ nguyên. Một đoạn hai dòng được lặp như một khối. Công cụ không thêm dấu phân cách sau bản sao cuối, vì vậy dòng trống ở cuối đầu vào có thể tạo thêm khoảng trống giữa các khối.

## Có thể tạo bao nhiêu văn bản?

Chọn tối đa 100.000 bản sao trong giới hạn đầu ra UTF-8 **1 MiB**, bao gồm cả dấu phân cách. Ví dụ, `😀` dùng bốn byte và dấu cách dùng một byte. Bản xem trước của kết quả dài sẽ được rút gọn. Sao chép hoặc tải tệp TXT để lấy tất cả bản sao. Để tạo dãy gồm các số khác nhau, hãy thử [Công cụ tạo danh sách số](../number-list-generator/).
