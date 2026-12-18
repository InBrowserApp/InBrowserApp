## Chuyển ô bảng tính thành bảng HTML

Sao chép một vùng từ Excel hoặc Google Sheets và dán vào đây. Bạn cũng có thể mở tệp CSV hoặc TSV UTF-8. Các ô bảng tính thường dùng dấu tab. Nếu bản xem trước tách giá trị sai chỗ, hãy chọn dấu phân cách thủ công. Công cụ hỗ trợ dấu phẩy, tab, dấu chấm phẩy và dấu gạch đứng.

Ví dụ, bản ghi CSV `001,"Tea, green",4` có ba trường. Dấu ngoặc kép giữ dấu phẩy trong trường thứ hai. Các số không đầu `001` được giữ nguyên. Dùng hai dấu ngoặc kép để biểu thị một dấu ngoặc kép thực trong trường được đặt trong ngoặc kép. Dòng trống bị bỏ qua, nhưng ô trống vẫn được tính. Mọi bản ghi phải có cùng số trường. Để sửa trường bị thiếu, dùng [trình sửa CSV](/vi/tools/csv-editor/).

## Tạo tiêu đề có ý nghĩa

Dùng hàng đầu làm tên cột và cột đầu làm nhãn hàng khi nó xác định nội dung còn lại của hàng. Công cụ thêm `scope="col"` hoặc `scope="row"` vào ô `<th>` tương ứng. Một `<caption>` ngắn giúp người dùng trình đọc màn hình nhận biết bảng, ví dụ “Giá quán cà phê bằng euro”. Xem [hướng dẫn bảng có hai tiêu đề của W3C](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Sao chép mã hoặc lưu trang

**Sao chép HTML** chỉ sao chép bảng cho trang web hoặc CMS. **Tải HTML** lưu một trang UTF-8 hoàn chỉnh. Bản xem trước dùng kiểu của trang này. Bảng được tạo không có kiểu tích hợp nên có thể kế thừa CSS của trang bạn. Xuống dòng trong dấu ngoặc kép thành `<br>`, còn văn bản như `<b>` được thoát thay vì diễn giải thành mã đánh dấu.

Việc chuyển đổi chạy trong trình duyệt. Giới hạn đầu vào là 64 KiB, 2.000 ô và 50 cột. Với README trên GitHub, hãy thử [trình sửa bảng Markdown](/vi/tools/markdown-table-editor/).
