## Cách kiểm tra đề Sudoku mà không xem đáp án

Chọn một ô rồi nhập số bằng các nút trên màn hình hoặc bàn phím. Dùng phím mũi tên để di chuyển và nhấn Backspace hoặc Delete để xóa số. Chọn **Kiểm tra đề** để biết đề có nghiệm duy nhất hay không. Các số bạn đã nhập vẫn được giữ nguyên.

Nếu chỉ cần một gợi ý, hãy chọn ô trống rồi nhấn **Gợi ý một ô**. Nếu ô đã chọn có số, công cụ sẽ hiện đáp án của ô trống tiếp theo. Chọn **Giải Sudoku** để xem đáp án cả bảng. Trong cả hai trường hợp, bạn đều có thể quay lại đề ban đầu.

## Dán đề dưới dạng văn bản

Nhập 81 ký tự trên một dòng hoặc chia thành chín dòng, mỗi dòng chín ký tự. Bắt đầu từ góc trên bên trái, đọc từng hàng từ trái sang phải. Dùng `0` hoặc `.` cho mỗi ô trống. Công cụ bỏ qua dấu cách và ký tự xuống dòng. Ví dụ, `53..7....` và `530070000` biểu thị cùng một hàng đầu tiên.

Khi bạn nạp đề, bảng mới sẽ thay thế bảng hiện tại. Bạn có thể sao chép đáp án hoàn chỉnh dưới dạng chín dòng chữ số.

## Cách đọc kết quả

Trong Sudoku tiêu chuẩn, mỗi chữ số từ 1 đến 9 phải xuất hiện đúng một lần trong từng hàng, từng cột và từng khối 3×3. Số trùng cho thấy quy tắc này đã bị vi phạm. Ngay cả khi không có số trùng, đề vẫn có thể vô nghiệm. Nếu gặp mâu thuẫn, hãy đối chiếu các số đã nhập với đề gốc.

Đề có nghiệm duy nhất nghĩa là mỗi ô trống chỉ có một giá trị có thể điền để hoàn thành cả bảng đúng quy tắc. Nếu có nhiều nghiệm, công cụ giữ nguyên đề. Hãy kiểm tra xem bạn có nhập thiếu số nào không.

Công cụ thử các cách đặt số và dừng khi tìm thấy nghiệm thứ hai. Giới hạn tìm kiếm giúp trang không bị treo khi gặp đề khó. Khi đạt giới hạn này, công cụ chưa thể kết luận. Việc giải diễn ra trong trình duyệt và chỉ áp dụng quy tắc tiêu chuẩn, không xét điều kiện đường chéo hay tổng các ô trong từng vùng nét đứt của Killer Sudoku.
