## Cách trích xuất liên kết từ PDF

Chọn PDF để xem địa chỉ web đằng sau văn bản và hình ảnh có thể nhấp. Tìm theo miền hoặc một phần đường dẫn để thu hẹp danh sách. Sao chép một URL, sao chép mọi kết quả với mỗi địa chỉ trên một dòng, hoặc tải URL phù hợp cùng số trang dưới dạng CSV. Cả sao chép danh sách và xuất đều bao gồm kết quả ngoài các hàng đang hiển thị.

Ví dụ, báo cáo có thể liên kết chữ “Đọc nghiên cứu” ở trang 2 và 7 đến `https://example.org/study`. Công cụ chỉ liệt kê địa chỉ một lần kèm cả hai số trang. Trang được đếm từ 1 theo thứ tự tệp, bao gồm trang bìa; nhãn trang in có thể khác.

## Những liên kết nào xuất hiện?

Công cụ đọc đích HTTP và HTTPS từ chú thích liên kết PDF. Trình đọc PDF có thể chuẩn hóa địa chỉ, chẳng hạn thêm dấu gạch chéo cuối miền. Chuỗi truy vấn và đoạn như `#results` khác nhau vẫn được tách riêng. Không bao gồm chuyển trang nội bộ, dấu trang, liên kết email và số điện thoại.

Một số trình xem tự biến địa chỉ in thành văn bản có thể nhấp. Nếu PDF chỉ chứa văn bản, hãy dùng [công cụ trích xuất văn bản PDF](../pdf-text-extractor/) rồi [trích xuất URL từ văn bản](../url-extractor/). Bản quét không có lớp văn bản có thể cần [PDF OCR](../pdf-ocr/) trước.

## Kiểm tra đích trước khi chia sẻ

So sánh địa chỉ với nhãn hiển thị trước khi xuất bản tài liệu hoặc gửi báo cáo. PDF được giữ trong trình duyệt. Công cụ hiển thị liên kết dưới dạng văn bản mà không mở hoặc kiểm tra hoạt động. Hãy xem xét miền lạ và xóa token truy cập riêng tư khỏi danh sách chia sẻ.
