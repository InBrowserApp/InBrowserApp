## JSONL và NDJSON là gì?

JSON Lines (JSONL) và JSON phân tách bằng dấu xuống dòng (NDJSON) lưu một giá trị JSON hoàn chỉnh trên mỗi dòng. Các ứng dụng thường ghi một đối tượng cho mỗi mục nhật ký, sự kiện hoặc hàng dữ liệu xuất ra. Mảng, chuỗi, số, giá trị boolean và `null` cũng đều hợp lệ. Mỗi dòng độc lập nên chương trình có thể đọc hoặc ghi thêm bản ghi ngay khi nhận được dữ liệu. Định dạng này thường dùng cho nhật ký có cấu trúc, luồng sự kiện, dữ liệu xuất từ cơ sở dữ liệu và tập dữ liệu học máy.

## Cách mở và tìm kiếm trong tệp JSONL

Mở hoặc kéo thả tệp `.jsonl`, `.ndjson`, `.log` hay tệp văn bản từ thiết bị, hoặc dán nội dung vào ô dữ liệu nguồn. Trình xem kiểm tra từng dòng ngay khi nhận được dữ liệu. Chọn một bản ghi để xem JSON đã định dạng hoặc sao chép văn bản gốc. Công cụ tìm theo tên trường và giá trị như chúng xuất hiện trong dữ liệu nguồn, không phân biệt chữ hoa chữ thường. Số dòng gốc được giữ nguyên khi bạn tìm kiếm hoặc chuyển trang.

Tệp và văn bản đã dán được xử lý ngay trong trình duyệt của bạn.

## Cách tìm và sửa dòng NDJSON bị lỗi

Chọn **Chỉ hiện lỗi** để xem tất cả các dòng không hợp lệ. Mở rộng dòng để xem thông báo từ bộ phân tích cú pháp và văn bản gốc. Dùng số dòng để tìm đúng vị trí trong trình soạn thảo đang mở dữ liệu gốc. Bạn vẫn có thể xem các bản ghi hợp lệ trong khi xử lý lỗi.

Các lỗi thường gặp gồm bản ghi chưa đầy đủ, khóa thiếu dấu ngoặc kép, dấu phẩy thừa ở cuối hoặc một bản ghi bị tách thành nhiều dòng. Dùng văn bản UTF-8 với một giá trị mỗi dòng. Cả kiểu xuống dòng LF và CRLF của Windows đều được hỗ trợ. Dòng trống được báo lỗi, còn tệp có thể kết thúc bằng một ký tự xuống dòng. Công cụ kiểm tra cú pháp JSON trên từng dòng. Các bản ghi có thể chứa những trường khác nhau và không cần tuân theo JSON Schema.

## Khi nào dùng Trình định dạng JSON

Dùng [Trình định dạng JSON](../json-formatter/) cho một tài liệu JSON duy nhất, chẳng hạn như phản hồi API đã định dạng để dễ đọc hoặc mảng chứa nhiều đối tượng. Dùng trình xem này khi mỗi dòng là một bản ghi riêng, không có dấu phẩy giữa các dòng hay mảng bao quanh toàn bộ bản ghi.
