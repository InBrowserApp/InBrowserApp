## Cách tìm đường găng của dự án

Mỗi dòng ghi tên công việc, thời lượng và các công việc trước, cách nhau bằng dấu chấm phẩy hoặc tab. Ví dụ, `Dựng trang;3;Thiết kế,Duyệt bài` nghĩa là Dựng trang mất 3 đơn vị thời gian và chỉ bắt đầu khi cả Thiết kế và Duyệt bài đã hoàn tất. Khi dán từ bảng tính, hãy bỏ dòng tiêu đề. Các dòng có thể xếp theo thứ tự bất kỳ nhưng tên tham chiếu phải khớp chính xác.

Dùng một đơn vị duy nhất như giờ hoặc ngày làm việc. Nhập 0 cho các mốc tiến độ. Thời gian được tính từ lúc dự án bắt đầu. Công việc kéo dài 2 ngày bắt đầu tại mốc 0 sẽ kết thúc tại mốc 2, khi công việc sau có thể bắt đầu. Phép tính giả định luôn đủ nguồn lực, không có ngày nghỉ hoặc thời gian chờ thêm giữa các công việc.

Trong ví dụ, Lập kế hoạch mất 2 ngày, Thiết kế 4 ngày và Dựng trang 3 ngày. Mốc Ra mắt không mất thêm thời gian nên đường này dài 9 ngày. Viết bài và Duyệt bài mất tổng cộng 3 ngày và diễn ra song song với Thiết kế. Cộng tất cả thời lượng sẽ cho kết quả dài hơn thực tế.

## Dự trữ toàn phần khác dự trữ tự do thế nào?

Dự trữ toàn phần là thời gian có thể trì hoãn một công việc mà không làm chậm thời điểm hoàn thành dự án. Dự trữ tự do còn yêu cầu không làm lùi thời điểm bắt đầu sớm nhất của bất kỳ công việc nào ngay sau đó. Tất cả công việc cuối cùng đều có hạn chót là thời điểm kết thúc dự án.

Viết bài kết thúc tại mốc 4 và Duyệt bài có thể bắt đầu ngay. Viết bài có 1 ngày dự trữ toàn phần nhưng dự trữ tự do bằng 0. Nếu chậm 1 ngày, Duyệt bài bắt đầu tại mốc 5 và Dựng trang vẫn bắt đầu được tại mốc 6. Viết bài và Duyệt bài dùng chung 1 ngày dự trữ này. Nếu mỗi việc đều chậm 1 ngày thì Ra mắt cũng bị lùi.

## Phương pháp đường găng (CPM) xử lý các đường dài nhất bằng nhau ra sao?

Khi tính xuôi, lấy thời điểm kết thúc muộn nhất trong các công việc trước làm thời điểm bắt đầu sớm, rồi cộng thời lượng. Khi tính ngược, lấy giá trị nhỏ nhất trong các thời điểm bắt đầu muộn của những công việc ngay sau làm thời điểm kết thúc muộn, rồi trừ thời lượng. Lấy thời điểm bắt đầu muộn trừ thời điểm bắt đầu sớm sẽ được dự trữ toàn phần.

Đổi thời lượng Duyệt bài từ 1 ngày thành 2 ngày. Cả hai nhánh cùng kết thúc tại mốc 6 và dự án vẫn mất 9 ngày. Dùng nút chuyển đường để xem cả hai đường găng. Rút ngắn một nhánh không làm thay đổi độ dài nhánh còn lại.
