## Kiểm tra biểu thức XPath trên XML

Dán XML hoặc mở tệp UTF-8, nhập biểu thức XPath rồi chọn **Chạy XPath**. Bạn có thể dùng bộ xử lý XPath 1.0 của trình duyệt để thử biểu thức chọn nút trước khi đưa vào phần tích hợp, bài kiểm thử hoặc tập lệnh. Dữ liệu đầu vào và kết quả được giữ trong trình duyệt.

## Đọc và sử dụng kết quả

XPath có thể chọn các nút hoặc trả về một chuỗi, một số hay một giá trị Boolean. Phần tử khớp hiển thị dưới dạng XML, còn thuộc tính và nút văn bản hiển thị giá trị của chúng. Mở ví dụ và dùng `//ns:book/@id` để lấy mã sách hoặc `count(//ns:book)` để đếm số sách. Sao chép kết quả khi cần dùng ở nơi khác.

## Truy vấn XML có không gian tên

Dùng các tiền tố được khai báo trên phần tử gốc của XML hoặc tự thêm tiền tố trong mục **Ánh xạ không gian tên**. Ví dụ, với `b=urn:books` bạn có thể truy vấn `//b:book`. Nếu phần tử gốc khai báo không gian tên mặc định, công cụ sẽ chọn một tiền tố chưa được dùng, chẳng hạn `ns`, rồi hiển thị tiền tố đó cùng kết quả. Hãy dùng tiền tố này trước tên phần tử trong biểu thức XPath, kể cả khi XML gốc không có tiền tố.
