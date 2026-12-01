## Tạo bản ghi TXT cho DMARC

Nhập tên miền bạn dùng trong địa chỉ gửi ở trường From, chọn chính sách rồi thêm địa chỉ hộp thư nhận báo cáo tổng hợp nếu cần. Công cụ tạo bản ghi DNS ngay khi bạn nhập. Sao chép riêng tên và giá trị vào một bản ghi TXT tại nhà cung cấp DNS. Với `example.com`, tên đầy đủ là `_dmarc.example.com`. Nếu nhà cung cấp tự thêm tên vùng DNS, hãy bỏ phần đuôi đó. Ví dụ, tên tương đối của `_dmarc.news.example.com` trong vùng `example.com` là `_dmarc.news`. Nếu đã công bố bản ghi DMARC, hãy cập nhật bản ghi đó.

## Chọn chính sách DMARC

Bắt đầu với `p=none` khi bạn cần theo dõi xem nguồn gửi nào đạt DMARC. Khi thêm địa chỉ nhận báo cáo tổng hợp, công cụ sẽ thêm thẻ `rua`. Bản ghi ví dụ dưới đây chỉ yêu cầu gửi báo cáo.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Xem báo cáo và kiểm tra xem các nguồn gửi hợp lệ có đạt DMARC nhờ SPF hoặc DKIM khớp miền hay không. `p=quarantine` đề nghị bên nhận xử lý thư không đạt DMARC như thư đáng ngờ. `p=reject` đề nghị từ chối thư đó và thường phù hợp với tên miền kiểm soát chặt nguồn gửi. Chỉ dùng chính sách này khi thư hợp lệ đã được ký bằng DKIM khớp miền. Bên nhận áp dụng chính sách phát thư của họ. Dùng cài đặt nâng cao để đặt chính sách riêng cho tên miền con hoặc yêu cầu tên miền khớp chính xác khi đối chiếu DKIM hay SPF.

## Công bố và xác minh bản ghi

Lưu bản ghi TXT tại nhà cung cấp DNS rồi tra cứu tên đầy đủ sau khi thay đổi đã lan truyền. Nếu nhà cung cấp giới hạn mỗi chuỗi ở 255 byte, hãy chia giá trị dài hơn thành nhiều chuỗi đặt trong dấu ngoặc kép trong cùng một bản ghi TXT. Nếu địa chỉ nhận báo cáo tổng hợp thuộc tên miền của tổ chức khác, tên miền nhận có thể cần cấp phép nhận báo cáo. Công cụ tạo bản ghi trong trình duyệt của bạn. Việc công bố, xác minh DNS và nhận báo cáo được thực hiện qua nhà cung cấp DNS và email. Xem [RFC 9989 về chính sách DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) và [RFC 9990 về báo cáo tổng hợp](https://www.rfc-editor.org/rfc/rfc9990.html).
