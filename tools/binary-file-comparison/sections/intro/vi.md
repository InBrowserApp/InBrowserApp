## Cách so sánh hai tệp nhị phân

Chọn hai tệp và nhấn **So sánh tệp**. Công cụ hỗ trợ tệp lưu trữ, ảnh firmware, dữ liệu đã xuất và các tệp khác. Công cụ đọc từng phần tại các vị trí byte tương ứng và đếm mọi khác biệt. Cả hai tệp được đọc trong trình duyệt và vẫn nằm trên thiết bị của bạn.

## Đọc độ lệch và byte thập lục phân

Độ lệch được tính từ 0 ở đầu mỗi tệp. Ví dụ, `0x00000010` là độ lệch 16, tức byte thứ 17. Nếu cùng vị trí đó là `7F` trong tệp thứ nhất và `80` trong tệp thứ hai thì đó là một vị trí byte khác nhau. Bảng hiển thị theo thứ tự tối đa 64 khác biệt đầu tiên; tổng số bao gồm tất cả vị trí khác nhau.

## So sánh các tệp có độ dài khác nhau

Khi một tệp ngắn hơn, bảng hiển thị **Hết tệp** tại các vị trí vượt quá tệp đó. Nếu tệp 100 byte giống 100 byte đầu của tệp 104 byte, khác biệt đầu tiên ở độ lệch 100 và tổng cộng có bốn khác biệt. Phép so sánh dùng các độ lệch tương ứng, nên một byte được chèn có thể dịch phần còn lại của tệp và làm nhiều vị trí sau đó khác nhau.
