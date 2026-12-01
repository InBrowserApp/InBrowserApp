## Cách chia tệp thành các phần

Chọn một tệp trong **Chia tệp** và đặt kích thước tối đa mỗi phần. Tệp 250 MiB chia theo mức 100 MiB tạo ra hai phần 100 MiB và một phần 50 MiB. Tải từng phần riêng lẻ hoặc dùng **Tải các phần dạng ZIP** để lưu chung. Giải nén ZIP để lấy các phần riêng biệt đem chuyển.

## Cách ghép các phần tệp được đánh số

Mở **Ghép các phần** và chọn tất cả các phần của một tệp. Công cụ đọc số phần từ tên tệp và sắp xếp theo thứ tự số. Công cụ hỗ trợ tên như `backup.bin.part001-of-003` và hậu tố số đơn giản như `backup.bin.001`. Khi đủ các phần, chọn **Tải tệp đã ghép** để lấy lại `backup.bin`.

## Kiểm tra đủ các phần

Giữ nguyên tên từng tệp được tạo, bao gồm số thứ tự và tổng số phần. Trong bộ ba phần, `backup.bin.part001-of-003` và `backup.bin.part002-of-003` cho công cụ biết phần 3 còn thiếu. Tên có hậu tố đơn giản `.001` cho biết thứ tự các phần. Khi ghép định dạng này, hãy chọn đủ bộ, kể cả phần cuối. Việc chia và ghép xử lý byte thô và chạy trên thiết bị của bạn.
