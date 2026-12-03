## Vẽ biểu đồ có thanh sai số từ dữ liệu đo

Dán dữ liệu từ bảng tính hoặc mở tệp CSV hay TSV để vẽ biểu đồ số đo có thanh sai số. Bạn có thể dùng số đo lặp lại để tính giá trị trung bình và mức độ biến thiên của từng nhóm, hoặc nhập giá trị và độ dài thanh sai số đã tính sẵn. Mỗi điểm biểu thị số đo hoặc giá trị trung tâm đã tính. Đoạn thẳng có vạch ngang ở hai đầu biểu thị khoảng sai số.

## Định dạng dữ liệu

### Số đo lặp lại

Chọn **Số đo lặp lại** và dùng hai cột. Cột đầu chứa tên nhóm hoặc giá trị X dạng số, cột thứ hai chứa một số đo. Để vẽ ba số đo của nhóm A, hãy nhập dòng tiêu đề, chẳng hạn `Group,Measurement`, rồi nhập `A,8`, `A,10` và `A,12` trên ba dòng riêng. Các số đo này có giá trị trung bình bằng 10 và độ lệch chuẩn mẫu bằng 2.

### Giá trị kèm sai số đã tính

Chọn **Giá trị kèm sai số** nếu bạn đã biết giá trị trung tâm và độ dài thanh sai số. Dòng `A,10,2` đặt điểm tại 10 với hai đầu thanh ở 8 và 12. Với bốn cột, `A,10,1,3` cho hai đầu ở 9 và 13. Nhập độ dài tính từ giá trị trung tâm đến đầu thanh theo cùng đơn vị với số đo. Dùng **Dòng đầu chứa tên cột** để chỉ định dòng đầu là tiêu đề hay dữ liệu.

## Chọn đại lượng mà thanh sai số biểu thị

Với số đo lặp lại, **Độ lệch chuẩn mẫu (SD)** cho biết mức độ phân tán của từng số đo quanh giá trị trung bình. **Sai số chuẩn của giá trị trung bình (SEM)** ước lượng độ chính xác của giá trị trung bình từ các phép đo độc lập. Công cụ tính SEM bằng cách lấy độ lệch chuẩn mẫu chia cho căn bậc hai của số phép đo. Nếu một nhóm chỉ có một số đo, biểu đồ sẽ hiển thị điểm và bỏ qua thanh sai số.

Khi nhập sai số trực tiếp, dùng **Nhãn thanh sai số** để cho biết thanh biểu thị đại lượng nào trong phân tích, chẳng hạn SD hoặc khoảng tin cậy 95%. Hãy nêu định nghĩa sai số và cỡ mẫu trong báo cáo đi kèm để người đọc hiểu đúng các khoảng này.

## Đặt nhãn, chia trục và xuất biểu đồ

Chọn **Theo nhóm** cho các nhóm như nhóm đối chứng hoặc nhóm xử lý. Chọn **Theo giá trị số** để các mốc thời gian, liều lượng hoặc giá trị số khác nằm đúng khoảng cách trên trục X. Đặt nhãn và đơn vị cho các trục trước khi xuất. Chẳng hạn, nhập Time và min cho trục X để hiển thị Time (min).

Chọn **Tải PNG xuống** để chèn biểu đồ vào báo cáo hay bản trình chiếu. Chọn **Tải SVG xuống** để có thể chỉnh sửa các điểm đánh dấu, trục và văn bản. Việc nhập dữ liệu, tính toán và xuất tệp đều diễn ra trong trình duyệt.
