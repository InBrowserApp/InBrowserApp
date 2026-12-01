## Cách xem bản vá Git

Dán kết quả của `git diff --no-color` hoặc `git show --format=`, hoặc chọn **Mở tệp** để đọc tệp `.patch` hay `.diff` trên máy. Chọn **Xem bản vá**, rồi chọn một tệp để xem các thay đổi. **Dùng mẫu** cho thấy một bản vá có thể chứa cả thay đổi văn bản và thay đổi chỉ liên quan đến tệp. Trình xem đọc bản vá trong trình duyệt.

## Đọc unified diff

Unified diff nhóm các thay đổi gần nhau thành các khối. Phần đầu như `@@ -4,3 +4,4 @@` mô tả dòng bắt đầu và số dòng trước và sau thay đổi. Dòng bắt đầu bằng `-` đã bị xóa, dòng bắt đầu bằng `+` được thêm vào, còn dấu cách ở đầu biểu thị ngữ cảnh có trong cả hai phiên bản. Các cột cũ và mới cho biết vị trí của mỗi dòng trong hai phiên bản. Dấu báo thiếu ký tự xuống dòng áp dụng cho dòng ngay phía trên.

## Nhận biết đổi tên, quyền và thay đổi nhị phân

Bản vá Git có thể ghi nhận việc đổi tên, sao chép hoặc thay đổi chế độ tệp mà không thay đổi dòng văn bản nào. Ví dụ, đổi chế độ từ `100644` sang `100755` làm cho tệp thông thường có thể thực thi. Trình xem nhận biết các thay đổi nhị phân để bạn tìm thấy chúng trong danh sách tệp. Công cụ cũng đọc các tệp đính kèm văn bản chuẩn do `git format-patch` tạo ra.

## Xem thay đổi trong commit hợp nhất

Diff kết hợp của commit hợp nhất dùng nhiều cột số dòng cũ trong cùng một khối. Để xem các bản vá unified riêng so với từng commit cha, hãy chạy `git show -m --format= HEAD` cho commit hợp nhất hiện tại. Trình xem hiển thị các thay đổi trong bản vá. Để so sánh hai phiên bản văn bản đầy đủ, hãy dùng công cụ so sánh văn bản của trang. [Định dạng bản vá Git](https://git-scm.com/docs/diff-generate-patch.html)
