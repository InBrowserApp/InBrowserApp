## Cách tăng hoặc giảm tốc độ GIF

Mở GIF động hoặc thử quả bóng nảy. Chọn tốc độ hoặc di chuyển thanh trượt rồi chọn Phát để xem trước. Đổi tốc độ sẽ dừng bản xem trước để bạn phát lại từ khung đầu. Ở 1× bạn có thể kiểm tra bản gốc. Tải GIF mới khi thời gian phù hợp.

Dùng 0,5× để người xem có thêm thời gian đọc bản ghi màn hình. Ảnh động ba giây sẽ mất khoảng sáu giây; ở 2× mất khoảng 1,5 giây. Thời gian hiển thị là cho một lần phát, bất kể số lần GIF lặp.

## Vì sao thời lượng có thể khác mục tiêu?

GIF lưu độ trễ theo bước 10 ms. Công cụ chia độ trễ từng khung cho tốc độ, áp dụng giới hạn rồi làm tròn tổng tích lũy đến 10 ms gần nhất. Cách này phân bổ việc làm tròn qua các khung. Ở 2×, hai khung 50 ms liên tiếp ở đầu trở thành 30 ms và 20 ms, giữ tổng thời gian 50 ms.

Nhiều trình duyệt phát khung thiếu độ trễ hoặc dưới 20 ms trong khoảng 100 ms. Công cụ dùng cùng ước lượng đó. Độ trễ sau điều chỉnh nằm từ 20 ms đến 655,35 giây. GIF đã có 20 ms mỗi khung không thể phát nhanh hơn ở đây. Phát thực tế có thể khác tùy trình xem.

## Tệp giữ lại những gì?

Công cụ thay đổi thời gian mà không mã hóa lại hình ảnh. Thứ tự khung, kích thước, màu, độ trong suốt, thiết lập lặp và siêu dữ liệu nhúng được giữ nguyên. Kích thước tệp thường thay đổi rất ít. Để giảm kích thước, dùng [công cụ nén GIF](/vi/tools/gif-compressor/) hoặc [đổi kích thước GIF](/vi/tools/gif-resizer/).

Xử lý diễn ra trong trình duyệt này. Chọn GIF động tối đa 25 MB và 500 khung, mỗi cạnh tối đa 4096 pixel. Chiều rộng nhân chiều cao nhân số khung không được vượt 100 triệu pixel.
