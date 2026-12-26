## Sửa đường dẫn danh sách phát sau khi chuyển thư viện

Danh sách phát M3U ghi vị trí tệp. Sau khi sao chép danh sách phát và phương tiện sang thiết bị khác, danh sách có thể vẫn trỏ đến ổ đĩa hoặc thư mục không còn tồn tại. Mở danh sách tại đây, chọn dấu phân cách của trình phát mới và kiểm tra đường dẫn đã đổi trước khi lưu tệp `.m3u8` UTF-8. Giữ bản gốc đến khi đã thử bản mới.

Ví dụ, danh sách phát Windows chứa `D:\Audio\Field\Rain.flac`. Đặt thư mục gốc là `D:\Audio`, thư mục mới là `/mnt/audio` và dấu phân cách là `/`. Mục mới sẽ là `/mnt/audio/Field/Rain.flac`. Mục trong `D:\AudioBooks` không đổi vì tên thư mục phải khớp hoàn toàn.

## Giúp danh sách phát M3U dễ di chuyển

Để lưu danh sách phát trong thư mục trên cùng của thư viện, chỉ nhập thư mục gốc. Khi dùng dấu gạch chéo xuôi, ví dụ trở thành `./Field/Rain.flac`. Lưu danh sách phát cạnh thư mục `Field`. Bạn có thể chuyển cả cây thư mục cùng nhau nếu trình phát phân giải đường dẫn tương đối từ vị trí danh sách phát.

Khi để trống cả hai ô thư mục, công cụ đổi dấu phân cách trong mọi đường dẫn cục bộ. Chỉ đổi dấu gạch chéo không ánh xạ ký tự ổ đĩa Windows sang điểm gắn kết Linux. Việc khớp thư mục phân biệt chữ hoa chữ thường và coi cả hai kiểu gạch chéo là dấu phân cách. Công cụ không phân giải `..` hay kiểm tra tệp có tồn tại không.

## Những gì được giữ trong tệp?

Công cụ giữ chú thích, thông tin bài `#EXTINF`, dòng trống, mục trùng lặp và thứ tự mục. URL, kể cả địa chỉ `file://`, không thay đổi. Tệp manifest phát trực tuyến HLS bị loại trừ. Không có bài nào được sao chép, phát hoặc tải về.

Nếu tệp M3U cũ dùng bộ ký tự cũ, trước tiên hãy lưu dưới dạng UTF-8 bằng [công cụ chuyển đổi mã hóa văn bản](/vi/tools/text-encoding-converter/). Để kiểm tra cấu trúc mới, hãy so sánh kết quả với đường dẫn tương đối từ [công cụ tạo danh sách tệp](/vi/tools/file-list-generator/).
