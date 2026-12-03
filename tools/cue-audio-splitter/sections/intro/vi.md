## Cách tách album FLAC hoặc WAV bằng tệp CUE

1. Chọn hoặc thả tệp âm thanh chứa toàn bộ album và tệp `.cue` tương ứng. Bạn có thể thêm hai tệp cùng lúc hoặc lần lượt.
2. Kiểm tra tên bài, thời điểm bắt đầu và thời lượng trong danh sách. Nếu các mốc thời gian có vẻ sai, hãy thay bằng tệp CUE đi kèm album.
3. Chọn **Tách thành từng bài**. Tải riêng bài bạn muốn hoặc chọn **Tải tất cả dưới dạng ZIP** để lưu trọn bộ.

Album FLAC tạo ra các tệp FLAC, còn album PCM WAV tạo ra các tệp WAV. Công cụ hỗ trợ âm thanh 16-bit và 24-bit, đồng thời giữ nguyên mẫu âm thanh, tần số lấy mẫu và các kênh. Tên tệp có số thứ tự và tên bài. Thẻ thông tin của tệp xuất lưu tên bài, nghệ sĩ, album và số thứ tự nếu có. Các tệp được xử lý ngay trên thiết bị của bạn.

## Tệp CUE xác định điểm cắt giữa các bài như thế nào?

Tệp CUE là tệp văn bản liệt kê các bài nằm trong một bản ghi duy nhất. Mỗi mốc `INDEX 01` cho biết thời điểm bắt đầu của một bài theo phút, giây và khung CD. Ví dụ, `03:12:37` là 3 phút, 12 giây và 37/75 giây. Công cụ dùng các mốc này để cắt đúng tại mẫu âm thanh tương ứng.

Phần âm thanh từ mốc `INDEX 00` đến mốc `INDEX 01` kế tiếp được giữ ở cuối bài trước. Phần âm thanh trước mốc bắt đầu bài đầu tiên được giữ trong bài 1, nhờ vậy toàn bộ bản ghi được giữ lại. Nếu tệp CUE liệt kê nhiều tệp, hãy dùng tệp CUE tương ứng với riêng tệp album bạn muốn tách.

## Vì sao tên một số bài bị lỗi ký tự?

Các tệp CUE cũ có thể dùng bảng mã theo từng ngôn ngữ hoặc khu vực. Nếu mục **Mã hóa văn bản CUE** xuất hiện, hãy chọn kiểu mã hóa hiển thị đúng tên bài trước khi tách. Bạn cũng có thể dùng trình soạn thảo văn bản để lưu tệp CUE ở dạng UTF-8, rồi mở lại.
