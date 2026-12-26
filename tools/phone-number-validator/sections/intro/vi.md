## Cách kiểm tra số điện thoại

Nhập một số bắt đầu bằng dấu cộng và mã quốc gia. Với số trong nước, chọn quốc gia hoặc khu vực cấp số đó. Dấu `+` ở đầu được ưu tiên hơn khu vực đã chọn. Để tìm nhiều số trong email hoặc tài liệu, hãy dùng [Trình trích xuất số điện thoại](../phone-number-extractor/).

Ví dụ, chọn Vương quốc Anh và nhập `020 7946 0958`. Số không ở đầu là tiền tố quay số trong nước. Cùng số đó ở dạng quốc tế là `+44 20 7946 0958`. Giữ nguyên các chữ số khi nhập số trong nước. Ở một số nước, trong đó có Ý, số không ở đầu có thể là một phần của số quốc tế.

## Nên sao chép định dạng nào?

- **E.164** dùng dấu cộng và tối đa 15 chữ số, bao gồm mã quốc gia. Trong ví dụ này, lưu `+442079460958` vào cơ sở dữ liệu liên hệ. Dùng trường văn bản để giữ dấu cộng.
- **Quốc tế** và **Quốc gia** dùng khoảng trắng và dấu câu quen thuộc để hiển thị. Dạng quốc gia giả định người đọc biết khu vực.
- **Liên kết điện thoại** cung cấp URI cho trang web hoặc [vCard](../vcard-generator/). Nhập `+1 202 555 0148 ext. 23` để nhận `tel:+12025550148;ext=23`. Số máy lẻ được hiển thị riêng với số chính và không nằm trong E.164.

## Kết quả hợp lệ có nghĩa là gì?

Chỉ có độ dài phù hợp là chưa đủ. Công cụ còn dùng quy tắc đánh số của libphonenumber-js để kiểm tra các chữ số. Dải số mới có thể chưa được nhận diện cho đến khi các quy tắc được cập nhật. Mã dịch vụ ngắn và số khẩn cấp nằm ngoài phạm vi kiểm tra.

Số điện thoại chỉ nằm trong trình duyệt. Không có cuộc gọi hay tin nhắn nào được gửi đi. Kết quả khớp không chứng minh ai sở hữu số đó hay số đó có thể nhận cuộc gọi hoặc tin nhắn.
