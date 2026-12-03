## Địa chỉ IPv6 link-local là gì?

Các thiết bị trên cùng một liên kết mạng dùng địa chỉ IPv6 link-local cho những tác vụ như khám phá láng giềng. Các địa chỉ này thuộc dải `fe80::/10`. Bộ định tuyến giữ lưu lượng link-local trong phạm vi liên kết đó. Công cụ dùng phương pháp EUI-64 sửa đổi trong [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A) để suy ra một địa chỉ link-local có thể dùng từ địa chỉ MAC 48 bit.

### Khi nào nên dùng

Chọn **Một địa chỉ** để kiểm tra một cặp địa chỉ, hoặc **Hàng loạt** để chuyển đổi danh sách thiết bị rồi đưa kết quả vào bảng tính. Để biết thiết bị thực sự dùng địa chỉ nào, hãy kiểm tra cài đặt mạng của thiết bị. Thiết bị có thể dùng địa chỉ được gán thủ công hoặc mã định danh giao diện khác, chẳng hạn như các mã được mô tả trong [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Cách ánh xạ EUI-64 hoạt động

1. Chuẩn hóa địa chỉ MAC thành 48 bit.
2. Đảo `U/L bit` trong byte đầu tiên.
3. Chèn `ff:fe` vào giữa để tạo mã định danh giao diện 64 bit.
4. Đặt mã định danh giao diện sau `fe80::` để tạo địa chỉ link-local.

### Định dạng đầu vào được hỗ trợ

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Chuyển đổi hàng loạt và xuất CSV

Chọn **Hàng loạt**, rồi dán mỗi địa chỉ MAC trên một dòng. Ví dụ, `00:11:22:33:44:55` cho kết quả `fe80::211:22ff:fe33:4455`, còn `AA-BB-CC-DD-EE-FF` cho kết quả `fe80::a8bb:ccff:fedd:eeff`. Bạn có thể dùng nhiều định dạng MAC được hỗ trợ trong cùng một danh sách.

Công cụ giữ số dòng và địa chỉ MAC gốc cho từng kết quả, kể cả khi có mục trùng lặp. Công cụ bỏ qua các dòng trống và đánh dấu các dòng không hợp lệ để bạn sửa ngay tại chỗ. **Tải CSV** xuất các dòng chuyển đổi thành công theo thứ tự nhập, với các cột `line`, `mac_address` và `ipv6_link_local`. Cả chuyển đổi và xuất tệp đều diễn ra trong trình duyệt.

### Hậu tố giao diện tùy chọn

Nhập tên giao diện như `eth0` hoặc `en0` khi lệnh chạy trên thiết bị cần chỉ số vùng để chọn liên kết mạng. Công cụ thêm dấu `%` và tên giao diện vào cuối địa chỉ IPv6, cho một kết quả hoặc cho từng kết quả trong lô. Để trống ô này nếu chỉ cần địa chỉ IPv6.
