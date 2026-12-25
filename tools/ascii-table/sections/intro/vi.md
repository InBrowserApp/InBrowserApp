## Cách đọc bảng mã ASCII

Bạn có thể tìm chữ `A` bằng cách nhập trực tiếp chữ đó hoặc nhập mã thập phân `65`, thập lục phân `0x41`, bát phân `0o101` hay nhị phân `0b01000001`. Khi tìm một chữ cái, cần phân biệt chữ hoa và chữ thường. Chữ `a` thường có mã 97. Chữ số `7` có mã 55, còn mã 7 là BEL.

ASCII dùng 7 bit. Cột nhị phân thêm một số 0 ở đầu để hiển thị đủ một byte. Với chuỗi dài hơn, hãy dùng công cụ [Chuyển đổi văn bản và mã nhị phân](/vi/tools/text-to-binary-converter/).

## Tab, dấu cách và ký tự kết thúc dòng

Các mã từ 0 đến 31 và mã 127 (DEL) là các ký tự không in được. Dãy ký tự in được bắt đầu từ dấu cách (32) và kết thúc ở `~` (126). Tab ngang (HT) là một ký tự duy nhất có mã 9, dù khi hiển thị có thể trông như nhiều dấu cách liền nhau.

Unix dùng LF (10) để kết thúc dòng. Văn bản trên Windows thường dùng CR (13) rồi đến LF (10). Khi bạn sao chép các hàng trong bảng, các ký tự này và dấu cách đều được ghi bằng tên viết tắt để bạn dễ nhận biết.

## Các mã lớn hơn 127 có ý nghĩa gì?

Không có bảng mã ASCII mở rộng chung cho mọi hệ mã hóa. Trong Windows-1252, một byte 0x80 biểu thị ký hiệu đồng euro. Trong UTF-8, cùng ký hiệu này cần ba byte `E2 82 AC`. UTF-8 giữ nguyên cả 128 giá trị ASCII ban đầu.
