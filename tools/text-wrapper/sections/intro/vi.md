## Chèn dấu ngắt dòng theo số ký tự

Dán văn bản thuần túy và chọn số ký tự mỗi dòng. Các **dấu ngắt dòng cố định** vẫn được giữ khi bạn sao chép hoặc tải tệp UTF-8. Trên màn hình hẹp, bạn có thể cuộn ngang phần xem trước để mỗi dòng hiển thị tương ứng với một dòng trong kết quả.

Bạn có thể thử 72 ký tự cho phần nội dung thông điệp commit trong Git, 78 cho email văn bản thuần túy hoặc 80 cho tệp README. Đây là các mức tham khảo. Công cụ đếm ký tự hiển thị theo cụm tự vị. Một chữ có dấu hoặc emoji gia đình có thể được tính là một ký tự dù gồm nhiều điểm mã. Ký tự rộng có thể chiếm hai cột trong cửa sổ dòng lệnh.

## Cách chọn vị trí ngắt dòng

Với giới hạn 9 ký tự, `one two three` được chia thành hai dòng. Dòng đầu là `one two` và dòng sau là `three`. Công cụ ưu tiên ngắt tại dấu cách hoặc ký tự tab, xóa chúng ở hai đầu dòng và gộp các dấu liên tiếp thành một dấu cách. Thao tác này có thể làm thay đổi thụt lề của mã nguồn và cách căn cột trong bảng.

Mặc định, các dấu ngắt dòng cũ được giữ lại. Khi dán một đoạn từ PDF, bạn có thể nối các dòng trước khi dàn lại đoạn. Mỗi dấu ngắt dòng đơn được thay bằng một dấu cách, còn các dòng trống giữa các đoạn vẫn được giữ.

Để giữ nguyên URL hoặc mã định danh dài trên một dòng riêng, hãy tắt tùy chọn tách từ. Dòng đó có thể vượt giới hạn. Dùng [Xóa dấu ngắt dòng](../remove-line-breaks/) nếu chỉ cần bỏ dấu ngắt cũ. Để gửi tin nhắn dài thành nhiều phần, hãy dùng [công cụ chia văn bản](../text-splitter/).
