## Xuất thư viện hoặc playlist dưới dạng XML

Trong ứng dụng Nhạc trên máy Mac, chọn Tệp → Thư viện → Xuất thư viện. Để xuất một playlist, hãy chọn playlist đó, chọn Tệp → Thư viện → Xuất playlist rồi chọn định dạng XML. Bạn cũng có thể mở bản sao lưu iTunes Music Library.xml cũ. Với cơ sở dữ liệu .itl của iTunes hoặc gói .musiclibrary, bạn cần xuất sang XML trước.

Chọn tệp XML, xem trước danh sách bài hát rồi tải CSV xuống. Bạn không cần đăng nhập hay có sẵn tệp âm thanh. Với playlist M3U hoặc M3U8, hãy dùng [công cụ chuyển M3U sang CSV](../m3u-to-csv-converter/).

## Vì sao số hàng có thể thay đổi?

Khi chọn “Tất cả bài hát trong XML”, mỗi mục trong từ điển Tracks được ghi trên một hàng theo thứ tự trong XML. Nếu chọn một playlist, các hàng sẽ theo thứ tự ID bài hát trong playlist đó. Ví dụ, các ID 42, 7 và 42 tạo ra ba hàng dù chỉ có hai bài hát khác nhau. Công cụ đếm rồi bỏ qua những mục tham chiếu đến bài hát không tìm thấy. Với playlist thông minh, công cụ dùng các mục đã lưu khi xuất tệp và không áp dụng lại các quy tắc.

## Đọc CSV trong Excel

Sắp xếp theo số lượt phát để tìm bài hát thường nghe hoặc theo ngày thêm để xem những bài mới thêm. Ô trống cho biết tệp đã xuất không có giá trị đó. Mức xếp hạng 80 trên thang điểm 0–100 tương ứng với bốn trên năm sao. Thời lượng được tính bằng mili giây nên 180000 tương đương ba phút.

Khi nhập CSV, hãy chọn mã hóa UTF-8, dùng dấu phẩy để phân tách các trường và đặt ID ở định dạng văn bản. Các giá trị có thể bị hiểu là công thức sẽ được thêm dấu nháy đơn ở đầu. Tệp không chứa đường dẫn trên máy nhưng lịch sử nghe nhạc vẫn có thể là thông tin riêng tư. Hãy kiểm tra tệp trước khi chia sẻ hoặc [chuyển CSV thành sổ làm việc Excel](../csv-to-xlsx-converter/).
