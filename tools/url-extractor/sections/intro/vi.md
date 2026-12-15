## Cách trích xuất liên kết từ văn bản

Dán nội dung cuộc trò chuyện, bản tin hoặc ghi chú Markdown vào ô **Văn bản gốc**. Công cụ liệt kê các địa chỉ web theo thứ tự xuất hiện, mỗi dòng một URL. Công cụ chạy trong trình duyệt và không mở bất kỳ liên kết nào. Danh sách cập nhật ngay khi bạn chỉnh sửa văn bản gốc.

Ví dụ, từ `Đọc [hướng dẫn](https://example.org/guide).`, bạn sẽ nhận được `https://example.org/guide`. Khi chọn **Thử ví dụ**, bạn sẽ thấy địa chỉ này xuất hiện hai lần trong văn bản. Công cụ tìm thấy tổng cộng 3 liên kết. Khi bật **Loại bỏ URL trùng lặp**, danh sách chỉ giữ lần xuất hiện đầu tiên của mỗi địa chỉ nên còn 2 URL. Hãy tắt tùy chọn này nếu muốn giữ mọi lần xuất hiện, chẳng hạn để đếm số lần một nguồn được trích dẫn.

## Những địa chỉ nào có trong danh sách?

Công cụ tìm các địa chỉ bắt đầu bằng `http://`, `https://` hoặc `www.`. Công cụ bỏ qua địa chỉ email, đường dẫn tương đối như `/guide` và tên miền không có tiền tố như `example.org`. Khi sao chép từ trang web, hãy nhớ sao chép cả địa chỉ liên kết. Riêng dòng chữ “Đọc thêm” không chứa URL để trích xuất.

Dấu câu xung quanh liên kết và dấu ngoặc đóng không có dấu mở tương ứng thường được bỏ qua. Các dấu ngoặc nằm trong liên kết như `https://example.org/wiki/Paris_(Texas)` vẫn được giữ nguyên. Trong văn bản thuần túy, đôi khi rất khó xác định điểm kết thúc của URL. Nếu dấu chấm hoặc dấu hỏi ở cuối là một phần của địa chỉ, hãy đối chiếu với văn bản gốc trước khi dùng danh sách.

## Sao chép liên kết hoặc lưu tệp văn bản

Chọn **Sao chép URL** để sao chép danh sách đang hiển thị vào bộ nhớ tạm, sau đó dán vào bảng tính hoặc tài liệu. Chọn **Tải TXT** để lưu danh sách đó dưới dạng tệp văn bản UTF-8. Cả hai thao tác đều giữ nguyên văn bản gốc.

Công cụ giữ nguyên cách viết của URL, các tham số truy vấn và phân đoạn. Ví dụ, `www.example.org/news?id=7#today` vẫn chứa cả mã bài viết và thông tin về phần cần xem trên trang. Hai địa chỉ khác nhau về chữ hoa, chữ thường, tham số hoặc dấu gạch chéo cuối URL được tính là hai liên kết riêng.

Để xóa thẻ chiến dịch khỏi các liên kết bắt đầu bằng `http://` hoặc `https://`, hãy dùng công cụ [Xóa tham số theo dõi khỏi URL](/vi/tools/url-tracking-cleaner/). Công cụ này giữ nguyên địa chỉ bắt đầu trực tiếp bằng `www.`. Để xem từng thành phần của một URL đầy đủ, hãy mở [Bộ phân tích và tạo URL](/vi/tools/url-parser-builder/).
