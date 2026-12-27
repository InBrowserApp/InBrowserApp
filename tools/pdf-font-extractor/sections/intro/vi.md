## Cách trích xuất phông chữ từ PDF

Chọn PDF để tìm các chương trình phông được nhúng trong tài nguyên trang và biểu mẫu lồng nhau. Tải một tệp hoặc lưu nhiều tệp cùng nhau dưới dạng ZIP. Công cụ đọc PDF ngay trên thiết bị mà không cài đặt hay kết xuất phông chữ. Chỉ trích xuất hoặc dùng lại phông khi giấy phép và quyền của bạn cho phép.

Ví dụ, hai trang có thể cùng tham chiếu một phông được nhúng. Bạn nhận được một tệp cho luồng dùng chung đó. Các luồng riêng có cùng tên phông sẽ có tên tệp được đánh số khác nhau, tránh ghi đè lên nhau trong ZIP.

## Tiền tố tập con có nghĩa là gì?

Tên như `ABCDEF+ExampleSans` cho thấy PDF có thể chứa một tập con. Công cụ xuất có thể chỉ lưu các ký hình cần thiết để hiển thị tài liệu. Trích xuất dữ liệu không thể khôi phục chữ bị thiếu hoặc dựng lại ánh xạ ký tự ban đầu. Ngay cả tệp không có tiền tố cũng có thể không đầy đủ.

- Tệp **TrueType và OpenType** dùng `.ttf` hoặc `.otf`. PDF có thể bỏ qua các bảng cần thiết cho ứng dụng máy tính. Kiểm tra tệp đáng tin cậy bằng [trình xem tệp phông chữ](../font-file-viewer/).
- Chương trình **CFF và Type 1** được lưu dưới dạng dữ liệu thô `.cff` và `.type1` cho công cụ chuyên dụng. Chúng không được chuyển sang OpenType hoặc đóng gói lại thành tệp PFB.

## Vì sao một số phông chữ bị thiếu?

PDF có thể tham chiếu phông trên thiết bị của người đọc, vẽ chữ thành đường dẫn hoặc lưu ảnh quét. Phông Type 3 định nghĩa ký hình bằng lệnh vẽ PDF và không có tệp phông riêng. Kiểm tra tham chiếu trang và trạng thái nhúng bằng [công cụ kiểm tra phông chữ PDF](../pdf-font-checker/). Để sao chép chữ, hãy dùng [công cụ trích xuất văn bản PDF](../pdf-text-extractor/).

Công cụ hỗ trợ luồng phông không nén và nén bằng Flate. Công cụ bỏ qua các kiểu mã hóa không được hỗ trợ và không mở PDF được mã hóa. Giới hạn là 32 MiB mỗi PDF, 2.000 trang, 200 luồng phông khác nhau và tổng cộng 64 MiB dữ liệu phông đã giải mã.
