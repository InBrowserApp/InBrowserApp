## Tách STL để in 3D

Mở hoặc thả tệp `.stl` dạng ASCII hoặc nhị phân vào công cụ. Trong mục **Cắt**, chọn trục X, Y hoặc Z. Mặt phẳng cắt vuông góc với trục đã chọn. Kéo thanh trượt hoặc nhập vị trí theo tọa độ gốc của mô hình, rồi chọn **Cắt mô hình**. Bản xem trước tách hai phần ra để bạn kiểm tra các mặt cắt mới. Tải phía dương hoặc phía âm xuống dưới dạng STL, hoặc lưu cả hai rồi nhập vào phần mềm cắt lớp.

Cách này hữu ích khi mô hình vượt chiều cao in của máy, khi bạn muốn in các phần theo những hướng khác nhau, hoặc khi bạn chỉ cần một phần của chi tiết. Công cụ tạo mặt mới tại chỗ mặt phẳng cắt qua khối. Các phần xuất ra giữ nguyên vị trí ban đầu, nên bạn có thể ghép chúng lại bằng phần mềm giữ nguyên tọa độ STL khi nhập tệp.

## Đổi kích thước STL theo phần trăm

Trong mục **Đổi kích thước**, nhập tỷ lệ phần trăm rồi so sánh kích thước theo X, Y và Z với kích thước gốc. Dùng 50% để giảm mọi kích thước còn một nửa, hoặc 200% để tăng gấp đôi. Công cụ giữ nguyên tỷ lệ giữa các chiều của mô hình và lấy gốc tọa độ của tệp làm mốc. STL lưu giá trị tọa độ, vì vậy hãy đọc kích thước theo đơn vị chiều dài của mô hình gốc hoặc phần mềm cắt lớp.

## Làm việc với lưới kín

Để lấp các mặt cắt mới, công cụ cần một khối kín có các mặt cùng quy ước hướng. Nếu lưới có khe hở hoặc hướng mặt bất thường, hãy thử [Sửa lưới STL](/tools/stl-mesh-repair/) và kiểm tra kết quả trước khi cắt lại. Bạn vẫn có thể đổi kích thước lưới bề mặt. Tất cả được xử lý ngay trong trình duyệt.
