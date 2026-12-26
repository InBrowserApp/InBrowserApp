## Cách trích xuất siêu liên kết từ Excel

Chọn tệp `.xlsx` hoặc `.xlsm` không mã hóa, tối đa 32 MiB. Chọn trang tính hoặc tìm theo đích, địa chỉ ô hay văn bản liên kết. Sao chép một đích, sao chép mọi kết quả mỗi dòng một đích, hoặc tải CSV có trang tính, ô, đích và văn bản. Liên kết lặp vẫn giữ vị trí ban đầu.

Ví dụ, danh mục sản phẩm có thể hiển thị **Manual** tại ô B7 trong khi đích thực là `https://example.org/manual.pdf`. Chỉ xuất văn bản hiển thị sẽ làm mất địa chỉ đó. Liên kết nội bộ như `#Prices!A1` trỏ đến một ô trong cùng sổ làm việc.

## Những liên kết nào được bao gồm?

Công cụ đọc liên kết ô đã chèn và công thức trực tiếp như `=HYPERLINK("https://example.org","Guide")` với đích trong dấu ngoặc kép. Một phạm vi liên kết xuất hiện một lần cùng văn bản của ô đầu tiên. Giá trị đã lưu có thể khác định dạng hiển thị trong Excel. Đường dẫn tương đối vẫn giữ nguyên.

Các công thức tạo đích từ ô khác không được tính. Kiểm tra chúng bằng [công cụ trích xuất công thức Excel](../excel-formula-extractor/). Liên kết trên hình ảnh và hình dạng bị loại trừ. Với địa chỉ văn bản thuần, dán các ô vào [công cụ trích xuất URL](../url-extractor/).

Việc xử lý diễn ra trong trình duyệt. Kiểm tra đích trước khi dùng. Để bảng tính không hiểu nhầm văn bản là công thức, khi xuất CSV, công cụ có thể thêm dấu nháy đơn ở đầu trường hoặc sau dấu phân cách trong địa chỉ. Hãy sao chép địa chỉ đích để giữ nguyên bản gốc.
