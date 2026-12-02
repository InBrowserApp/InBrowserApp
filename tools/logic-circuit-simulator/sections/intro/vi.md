## Lắp và thử mạch logic số

Với trình mô phỏng cổng logic trực tuyến này, bạn có thể lắp mạch logic tổ hợp từ công tắc đầu vào, cổng logic và chỉ báo đầu ra. Mô phỏng chạy ngay trong trình duyệt và hiển thị kết quả mỗi khi bạn đổi đầu vào hoặc sửa dây nối.

1. Mở một ví dụ hoặc chọn **Mạch trống**. Dùng danh sách linh kiện để thêm công tắc đầu vào, chỉ báo đầu ra hoặc cổng logic.
2. Chọn chân ra bên phải một linh kiện rồi chọn chân vào bên trái linh kiện khác. Một đầu ra có thể nối với nhiều đầu vào. Nếu chân vào đã có dây, dây mới sẽ thay dây cũ.
3. Chuyển công tắc đầu vào giữa `0` và `1`. Các giá trị trên mạch sẽ cập nhật ngay. Để tháo dây, chọn chân vào đang nối rồi chọn **Ngắt kết nối**. Dùng **Hoàn tác** để khôi phục cách bố trí hoặc dây nối trước đó.

## Thử bộ cộng bán phần và bộ cộng toàn phần

Bộ cộng bán phần cộng hai bit `A` và `B`. Cổng XOR cho bit tổng `S`, còn cổng AND cho bit nhớ `C`. Ví dụ mặc định có `A = 0` và `B = 1`, nên `S = 1` và `C = 0`. Đặt cả hai đầu vào thành `1` để xem kết quả nhị phân `10`, với bit tổng bằng `0` và bit nhớ bằng `1`.

Bộ cộng toàn phần có đầu vào thứ ba là bit nhớ vào `Cin`. Chọn **Bộ cộng toàn phần** để xem hai cổng XOR, hai cổng AND và một cổng OR tính `S` và `Cout` từ ba đầu vào. Hãy thử đặt cả ba đầu vào thành `1`. Khi đó, bit tổng và bit nhớ ra đều bằng `1`.

## Ý nghĩa của các cổng và tín hiệu

- **AND** cho `1` khi cả hai đầu vào ở mức cao. **OR** cho `1` khi ít nhất một đầu vào ở mức cao.
- **XOR** cho `1` khi hai đầu vào khác nhau. **XNOR** cho `1` khi hai đầu vào giống nhau.
- **NOT** đảo giá trị của một đầu vào. **NAND** đảo kết quả của AND, còn **NOR** đảo kết quả của OR.

Dấu gạch ngang (`–`) cho biết chưa xác định được giá trị tín hiệu. Lần theo đường tín hiệu để tìm chân vào chưa nối dây. Với một số cổng, chỉ cần một đầu vào là đủ để xác định đầu ra, chẳng hạn cổng AND có một đầu vào bằng `0`. Trình mô phỏng tính kết quả mạch tổ hợp với tín hiệu lan truyền tức thời. Công cụ chặn các vòng hồi tiếp vì kết quả của chúng có thể phụ thuộc vào trạng thái trước đó.
