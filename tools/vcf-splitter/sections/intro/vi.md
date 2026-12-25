## Cách chia tệp VCF thành từng liên hệ

Ứng dụng điện thoại hoặc email có thể xuất toàn bộ sổ địa chỉ thành một tệp VCF. Nếu ứng dụng khác chỉ nhập người đầu tiên, hãy chia tệp trước khi nhập. Chọn tệp, giữ **Số liên hệ mỗi tệp** là 1 và chọn **Chia VCF**. Tải tệp được đánh số cho liên hệ cụ thể hoặc giải nén ZIP để lấy tất cả.

## Tạo các lô nhỏ hơn để nhập

Đặt số liên hệ mỗi tệp theo giới hạn nhập của ứng dụng đích. Với **105 liên hệ** và nhóm **50**, các tệp chứa liên hệ 1–50, 51–100 và 101–105 theo thứ tự ban đầu. Số tệp theo thứ tự xuất, có thể khác thứ tự trong ứng dụng danh bạ.

## Ảnh và số điện thoại được xử lý thế nào?

Công cụ giữ nguyên bản ghi vCard đầy đủ, gồm nhiều số điện thoại, ảnh nhúng và trường tùy chỉnh, đồng thời giữ các liên hệ trùng. Để xóa bản sao giống hệt hoặc gộp lại tệp, dùng [công cụ gộp VCF](/vi/tools/vcf-merger/). Để xem chi tiết liên hệ trong bảng tính, dùng [công cụ chuyển vCard sang CSV](/vi/tools/vcard-csv-converter/).

Tệp phải chứa vCard hoàn chỉnh phiên bản 2.1, 3.0 hoặc 4.0. Mỗi thẻ bắt đầu bằng `BEGIN:VCARD` và kết thúc bằng `END:VCARD`. Nếu tệp xuất kết thúc giữa chừng một thẻ, hãy xuất lại sổ địa chỉ. Việc xử lý diễn ra trong trình duyệt. Tệp tải xuống chứa dữ liệu cá nhân, vì vậy chỉ chia sẻ những thẻ bạn định gửi.
