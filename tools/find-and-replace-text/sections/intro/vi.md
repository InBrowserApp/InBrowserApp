## Cách thay thế mọi kết quả khớp

Dán văn bản gốc và nhập từ, cụm từ hoặc nhiều dòng vào **Tìm**. Nhập văn bản mới vào **Thay bằng**. Số kết quả khớp và kết quả cập nhật khi bạn nhập. Kiểm tra bản xem trước rồi sao chép kết quả. Văn bản gốc vẫn được giữ khi bạn thử các nội dung thay thế khác nhau.

- **Cập nhật liên kết.** Tìm `old.example` và thay bằng `new.example` để đổi tên miền trong danh sách URL mà không đổi đường dẫn. Dấu chấm chỉ khớp với dấu chấm.
- **Xóa nhãn lặp.** Tìm `TODO: ` bao gồm dấu cách và để trống nội dung thay thế. Thêm cả dấu xuống dòng nếu muốn xóa toàn bộ dòng và dấu phân cách.
- **Chèn giá.** Thay `[price]` bằng `$10`. Dấu ngoặc vuông và dấu đô la là ký tự thông thường. Để chèn xuống dòng, nhấn Enter trong ô.

## Những kết quả khớp nào thay đổi?

**Phân biệt chữ hoa thường** được bật mặc định. Tắt tùy chọn này để thay cả `Blue` và `blue`. Kết quả khớp có thể nằm trong từ dài hơn, nên tìm `blue` cũng tìm thấy phần đầu của `blueberry`. Việc tìm kiếm đi từ trái sang phải và các kết quả không chồng lấp. Thay `aa` bằng `X` trong `aaa` cho `Xa`. Công cụ không tìm lại trong văn bản đã chèn.

Để tìm cả từ, mẫu hoặc nhóm bắt, dùng [công cụ kiểm tra và thay thế regex](/vi/tools/regex-tester-replacer/). Để xem thay đổi cạnh nhau, so sánh bản gốc và kết quả trong [so sánh văn bản](/vi/tools/text-diff/).
