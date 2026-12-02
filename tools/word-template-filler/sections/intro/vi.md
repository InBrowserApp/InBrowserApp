## Cách điền mẫu Word bằng dữ liệu CSV

Trong tài liệu Word, nhập dấu giữ chỗ như `{{Name}}` tại vị trí cần điền dữ liệu. Trong CSV, đặt tên cột là `Name` và nhập giá trị của mỗi người nhận trên một dòng riêng. Chọn **Mẫu Word** và **Dữ liệu CSV**, sau đó chọn **Tạo tệp Word** và **Tải ZIP xuống**.

Ví dụ, chèn `Chúc mừng {{Name}}!` vào mẫu giấy chứng nhận. Tệp CSV có tên cột `Name` và hai dòng `Alex`, `Mina` sẽ tạo hai tệp Word, mỗi tệp điền tên tương ứng. Các tệp được đánh số theo thứ tự dòng trong CSV.

## Chuẩn bị mẫu và dữ liệu

Lưu mẫu dưới dạng DOCX không mã hóa. Bạn có thể đặt dấu giữ chỗ dạng văn bản trong đoạn văn, bảng, đầu trang và chân trang. Văn bản chèn vào kế thừa định dạng của từng dấu giữ chỗ. Bạn có thể định dạng các trường trước trong Word.

Dùng dòng đầu tiên của CSV cho các tên cột không trùng lặp. Giữ đúng chữ hoa, chữ thường và khoảng trắng trong tên dấu giữ chỗ, chẳng hạn `{{First name}}`. Bạn có thể giữ lại các cột thừa trong CSV. Ô trống cho kết quả là phần văn bản trống. Lưu bảng tính dưới dạng CSV mã hóa UTF-8 để giữ nguyên chữ có dấu và ký tự ngoài bảng chữ cái Latinh. Giá trị dạng văn bản như `00123` giữ nguyên các số 0 ở đầu.

## Mở và kiểm tra tệp Word đã điền

Giải nén tệp ZIP rồi kiểm tra một tệp DOCX đã tạo trước khi gửi các tệp còn lại. Mẫu, dữ liệu và tệp đã tạo đều được xử lý trong trình duyệt. Dùng [Trình xem Microsoft Word](../microsoft-word-viewer/) để mở kết quả và [So sánh tài liệu Word](../compare-word-documents/) để kiểm tra sự khác nhau về câu chữ giữa hai tệp.
