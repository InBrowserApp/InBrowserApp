## NAS của tôi có bao nhiêu dung lượng?

Nhập số ổ đang dùng và dung lượng ghi trên mỗi ổ. Ví dụ, bốn ổ 8 TB có tổng dung lượng thô **32 TB**. RAID 5 cho **24 TB** sử dụng được (khoảng **21,83 TiB**) và chịu được một ổ hỏng. RAID 6 và RAID 10 đều cho **16 TB**, nhưng trong hai cấu hình này, chỉ RAID 6 đảm bảo hoạt động khi hai ổ bất kỳ bị hỏng.

## Các cấp RAID sử dụng dung lượng như thế nào?

Với **N** ổ cùng dung lượng **S**, hiệu suất lưu trữ bằng dung lượng sử dụng chia cho tổng dung lượng thô **N × S**.

- **RAID 0** chia dữ liệu trên các ổ. Toàn bộ **N × S** đều sử dụng được, nhưng một ổ hỏng có thể làm mất mảng.
- **RAID 1** lưu cùng dữ liệu trên mọi ổ. Công cụ này giả định tất cả nằm trong một bộ nhân bản nhiều ổ, nên dung lượng là **S** và có thể chịu tối đa **N − 1** ổ hỏng. Một số bộ điều khiển chỉ hỗ trợ nhân bản hai ổ.
- **RAID 5** dùng dữ liệu chẵn lẻ phân tán tương đương một ổ, còn **(N − 1) × S**. **RAID 6** dùng chẵn lẻ kép, còn **(N − 2) × S**.
- **RAID 10** chia dữ liệu giữa các cặp nhân bản, còn **N × S ÷ 2**. Nếu cả hai ổ trong cùng một cặp bị hỏng, mảng có thể bị mất.

## Vì sao hệ thống hiển thị ít dung lượng hơn?

Nhà sản xuất tính **1 TB** là một nghìn tỷ byte. **1 TiB** bằng **1,099,511,627,776 byte**. Vì vậy cùng một dung lượng có số đo nhỏ hơn theo TiB. Siêu dữ liệu hệ thống tệp, phân vùng hệ thống và ảnh chụp nhanh có thể làm giảm thêm dung lượng khả dụng.

Kiểm tra cấu hình thiết bị hỗ trợ trước khi mua ổ. Ổ khác dung lượng và mảng lai riêng của nhà sản xuất có thể cho kết quả khác. RAID không thay thế bản sao lưu riêng để phòng xóa nhầm hoặc mã độc tống tiền. Dùng [công cụ tính thời gian truyền](/tools/download-time-calculator/) để ước tính thời gian sao lưu qua mạng.
