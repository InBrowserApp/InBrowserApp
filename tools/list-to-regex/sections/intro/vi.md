## Chuyển một cột văn bản thành regex

Dán mỗi giá trị trên một dòng từ bảng tính, danh sách từ khóa hoặc báo cáo. Công cụ coi mỗi mục là văn bản nguyên dạng, bỏ dòng trống, xóa mục trùng hoàn toàn và giữ các mục khác chữ hoa chữ thường. Tắt tùy chọn cắt khoảng trắng nếu khoảng trắng đầu hoặc cuối có ý nghĩa. Danh sách được giữ trong trình duyệt.

Dùng công cụ để lọc báo cáo theo nhiều trang đích, tìm một trong các ID sản phẩm hoặc nhóm các cách viết của một thương hiệu. Với một dòng phân cách bằng dấu phẩy, trước tiên dùng [công cụ chuyển đổi danh sách](../comma-separated-list-converter/) để đặt mỗi mục trên một dòng.

## Cách hoạt động của mẫu

Thử ví dụ `v1.2`, `C++` và `A|B`. Khớp toàn bộ giá trị tạo ra `^(?:v1\.2|C\+\+|A\|B)$`. Các dấu gạch đứng không được thoát phân cách các lựa chọn. Dấu gạch chéo ngược khiến dấu chấm, dấu cộng và dấu gạch đứng trong `A|B` được hiểu là ký tự nguyên dạng. Nhóm không bắt giữ giúp cả hai neo áp dụng cho mọi lựa chọn.

- **Toàn bộ giá trị** dùng cả `^` và `$`. Nó khớp `v1.2` và không khớp `v1x2` hay `v1.20`.
- **Chứa** bỏ cả hai neo để tìm được `C++` trong `Learn C++ today`.
- **Bắt đầu bằng** chỉ giữ `^`, dùng cho tiền tố đường dẫn như `/shop/`.
- **Kết thúc bằng** chỉ giữ `$`, dùng cho phần mở rộng như `.pdf`.

Các mục dài hơn đứng trước để tìm `cat` và `catalog` có thể khớp toàn bộ `catalog`. Độ dài mẫu được tính bằng đơn vị mã UTF-16, bao gồm ký tự thoát và neo.

## Nơi dán kết quả

Sao chép mẫu vào trường regex hoặc [công cụ kiểm thử regex](../regex-tester-replacer/). Kết quả không có dấu gạch chéo bao quanh hay cờ. Để tìm chuỗi con, hãy chọn thao tác tìm kiếm ở công cụ đích. Công cụ luôn khớp toàn bộ trường vẫn yêu cầu khớp toàn bộ. Cách phân biệt chữ hoa chữ thường và xử lý nhiều dòng phụ thuộc vào công cụ đích.

Nếu nhúng mẫu vào chuỗi có dấu ngoặc kép trong mã nguồn, hãy tuân theo quy tắc thoát của ngôn ngữ đó. Ví dụ, dấu chấm nguyên dạng là `\.` trong trường regex và `"\\."` trong chuỗi JSON. Một số dịch vụ giới hạn độ dài mẫu, vì vậy hãy thử nhóm nhỏ hơn nếu danh sách dài bị từ chối.
