## Xuất phần tô sáng và ghi chú Kindle sang Markdown

Nếu Kindle có tệp `My Clippings.txt`, hãy kết nối bằng USB và tìm trong thư mục documents. Sao chép tệp vào máy tính rồi mở tại đây. Tên tệp có thể khác tùy ngôn ngữ thiết bị. Bạn cũng có thể dán vài mục đầy đủ để bắt đầu.

Chọn một cuốn sách hoặc giữ lựa chọn tất cả sách. Sao chép Markdown vào ghi chú hoặc lưu tệp `.md` trong kho Obsidian. Để kiểm tra cách hiển thị, hãy dán kết quả vào [trình xem trước Markdown](/vi/tools/markdown-previewer/).

## Cách nhóm các mục

Mỗi khối bắt đầu bằng dòng thông tin sách, tiếp theo là dòng bắt đầu bằng dấu gạch ngang, thường chứa vị trí và ngày. Mười dấu bằng (`==========`) phân cách các mục. Ví dụ, đoạn trích có tiêu đề `Field Notes (A. Reed)` và văn bản `Look for the tide line.` tạo ra tiêu đề `## Field Notes (A. Reed)`, siêu dữ liệu gốc dưới dạng mục danh sách và câu trích dẫn `> Look for the tide line.`.

Toàn bộ dòng thông tin sách, bao gồm tác giả nếu có, xác định một nhóm. Sách xuất hiện theo thứ tự gặp lần đầu. Trong mỗi sách, thứ tự tệp, các mục trùng lặp và dấu trang không có văn bản đều được giữ lại. Siêu dữ liệu giữ nguyên ngôn ngữ gốc nên không cần dịch ngày hoặc nhãn vị trí khi đổi ngôn ngữ thiết bị.

## Vì sao phần tô sáng có thể bị thiếu

Trước tiên hãy kiểm tra tệp nguồn. Tệp có thể cũ hơn các phần tô sáng mới nhất hoặc chứa thông báo giới hạn trích dẫn của nhà xuất bản. Công cụ chỉ đọc tệp cục bộ này và không thể khôi phục văn bản bị thiếu hay đồng bộ tài khoản Amazon. Sổ ghi chú xuất dưới dạng HTML hoặc bảng CSV dùng định dạng khác.

Nếu một khối thiếu dòng tiêu đề hoặc siêu dữ liệu, hãy kiểm tra số khối được báo trong tệp gốc. Đếm các khối không rỗng từ 1. Dấu câu Markdown được thoát khi cần để văn bản không bị biến thành định dạng. Kiểm tra ghi chú riêng tư trước khi chia sẻ tệp hoặc [chuyển sang PDF](/vi/tools/markdown-to-pdf-converter/).
