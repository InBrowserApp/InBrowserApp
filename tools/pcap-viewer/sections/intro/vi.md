## Mở bản ghi PCAP hoặc PCAPNG

Chọn **Mở bản ghi** hoặc thả tệp `.pcap` hay `.pcapng` vào trình xem. Dùng bản ghi có sẵn từ Wireshark, tcpdump hoặc công cụ bắt gói tin khác. Ví dụ cho thấy các phiên giao tiếp UDP và TCP. Tệp được đọc trên thiết bị của bạn bằng một worker của trình duyệt.

## Xem thời gian, địa chỉ và độ dài gói tin

**Gói tin** liệt kê từng khung theo thứ tự bắt được. Thời gian tính bằng giây kể từ dấu thời gian đầu tiên hiển thị phía trên bảng. Độ dài gói tin là độ dài gốc được ghi trong bản ghi. Tùy cài đặt bắt gói, số byte được lưu có thể ít hơn. Lọc theo giao thức, địa chỉ IP hoặc cổng để tìm nhanh lưu lượng.

## So sánh các phiên giao tiếp và kiểm tra định dạng được hỗ trợ

**Phiên giao tiếp** nhóm lưu lượng theo cả hai chiều giữa hai điểm cuối và tính tổng số gói tin cùng số byte gốc. Trình xem nhận diện các bản ghi Ethernet, raw IP, loopback và Linux cooked, đồng thời đọc phần đầu IPv4, IPv6, TCP, UDP, ICMP và ARP. Các loại liên kết khác vẫn hiển thị thời gian và độ dài gói tin nếu tệp có thông tin đó. Bản xem trước đọc tối đa 200.000 gói tin và tổng hợp các gói này. Nội dung gói tin không được hiển thị trong bản xem trước.
