## Kiểm tra CSV sản phẩm Shopify trước khi nhập

Mở tệp CSV bạn định nhập hoặc dán nội dung vào **CSV sản phẩm**. Chọn **Thêm sản phẩm mới** hoặc **Cập nhật sản phẩm hiện có**. Công cụ cho biết dòng nào trong bảng tính cần sửa và cách sửa. Chọn **Thử dữ liệu mẫu** để xem ví dụ về biến thể bị trùng và giá sai định dạng. Tệp CSV được xử lý ngay trong trình duyệt.

## Sửa tiêu đề cột và nhóm các dòng biến thể

Sản phẩm mới cần cột `Title`. Khi thêm biến thể hoặc cập nhật sản phẩm, bạn cũng cần cột `URL handle`. Công cụ nhận biết các tên cột cũ thường gặp như `Handle` và `Variant Price`. Giữ nguyên tiêu đề cột từ tệp xuất Shopify, dùng dấu phẩy để phân tách các cột và lưu tệp bằng mã hóa UTF-8.

Đặt tất cả các dòng của một sản phẩm liền nhau và dùng cùng một handle. Điền tên sản phẩm ở dòng đầu tiên và dùng tổ hợp giá trị tùy chọn khác nhau cho mỗi biến thể. Chẳng hạn, hai dòng `Black` và `Blue` của một mẫu áo dùng chung một handle. Để thêm ảnh, tạo một dòng chỉ chứa handle cùng thông tin ảnh sản phẩm.

## Đọc kết quả và kiểm tra lại

Tìm dòng được báo trong bảng tính, tính hàng tiêu đề là dòng 1. Sửa lỗi trước, rồi xem lại các cảnh báo phụ thuộc vào chế độ nhập đã chọn. Ví dụ, sửa giá `$19.99` thành `19.99`. Lưu hoặc dán lại CSV đã sửa rồi chọn **Kiểm tra CSV**.

Công cụ kiểm tra nội dung tệp. Khi nhập dữ liệu, Shopify sẽ kiểm tra cài đặt của cửa hàng, sản phẩm và biến thể đã có, cũng như khả năng truy cập ảnh. Xem [định dạng CSV sản phẩm Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) để biết ý nghĩa các cột và tải tệp xuất mẫu.
