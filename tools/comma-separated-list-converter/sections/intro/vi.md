## Chuyển một cột thành danh sách phân tách bằng dấu phẩy

Dán một cột mã sản phẩm từ Excel hoặc Google Sheets. Chọn **Mỗi mục một dòng** cho đầu vào và **Dấu phẩy (,)** cho đầu ra. Ba dòng `0012`, `0085` và `0012` sẽ trở thành `0012,0085,0012`. Thứ tự, các số 0 ở đầu và các mục trùng lặp đều được giữ nguyên.

Dùng **Hoán đổi dấu phân cách** để đảo chiều chuyển đổi mà vẫn giữ nguyên văn bản gốc. Để dán danh sách vào nhiều ô trên cùng một hàng trong bảng tính, hãy chọn **Tab** làm dấu phân cách đầu ra. Nếu muốn đổi hàng thành cột cho cả bảng, hãy dùng công cụ [Hoán đổi hàng và cột trong CSV](/vi/tools/csv-transposer/).

## Làm sao để tách danh sách khi tên có chứa dấu phẩy?

Chọn **Dấu phẩy (,)** cho đầu vào và **Mỗi mục một dòng** cho đầu ra. Danh sách `"Lee, Sam",Robin` sẽ được tách thành hai dòng. Dòng đầu là `Lee, Sam` và dòng thứ hai là `Robin`. Đặt dấu ngoặc kép mở ngay đầu trường. Nếu một giá trị được đặt trong ngoặc kép, hãy viết mỗi dấu ngoặc kép bên trong giá trị đó hai lần liên tiếp, như trong `"Size ""M"""`.

Khi chọn **Mỗi mục một dòng** cho đầu vào, công cụ coi toàn bộ nội dung mỗi dòng là văn bản thuần túy. Với các dấu phân cách khác, công cụ nhận diện các trường trong ngoặc kép và gộp các hàng theo thứ tự. Nếu một mục trong ngoặc kép trải dài trên nhiều dòng, hãy chọn dấu phân cách đầu ra như dấu phẩy hoặc tab để giữ trọn mục đó trong một trường.

## Giữ lại hoặc loại bỏ các mục trống

Theo mặc định, công cụ xóa khoảng trắng ở hai đầu mỗi mục và bỏ qua các mục trống. Để giữ lại mục trống trong `A,,C`, hãy tắt **Bỏ qua mục trống**. Để giữ cả phần thụt đầu dòng, hãy tắt thêm **Xóa khoảng trắng ở hai đầu mỗi mục**. Dùng [Trình sắp xếp dòng văn bản](/vi/tools/text-line-sorter/) để sắp xếp các dòng hoặc xóa dòng trùng lặp.

Nếu bạn dán văn bản từ nguồn không đáng tin cậy vào bảng tính, hãy đặt định dạng ô thành văn bản thuần túy trước khi dán. Một số ứng dụng bảng tính coi giá trị bắt đầu bằng `=` là công thức.
