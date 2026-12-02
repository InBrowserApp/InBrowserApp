## Cách đồng bộ phụ đề bị lệch dần

1. Chọn tệp SRT hoặc tệp WebVTT độc lập. Công cụ điền sẵn thời điểm bắt đầu của hai đoạn phụ đề ở đầu và cuối tệp. Bạn có thể sửa các mốc này để dùng hai câu thoại dễ nhận ra.
2. Với mỗi mốc đồng bộ, tìm đúng câu thoại đó trong video và nhập lúc câu thoại bắt đầu vào ô **Thời điểm đúng trong video**. Chọn hai thời điểm cách xa nhau trong cùng một bản dựng video.
3. Đối chiếu thời gian trong bản xem trước, rồi tải tệp phụ đề đã chỉnh theo định dạng gốc. Tệp luôn ở trên thiết bị của bạn.

## Ví dụ chỉnh độ lệch tăng dần

Giả sử đoạn phụ đề ở 00:00:10.000 cần xuất hiện vào 00:00:11.000 trong video, còn đoạn ở 00:01:50.000 cần xuất hiện vào 00:01:53.000. Hãy nhập hai cặp thời điểm này. Đoạn phụ đề ở 00:01:00.000 sẽ chuyển sang 00:01:02.000. Thời điểm bắt đầu và kết thúc đều được tính lại theo cùng một quy tắc. Nếu tất cả các đoạn lệch cùng một lượng thời gian, hãy dùng cùng độ chênh lệch ở cả hai mốc đồng bộ.

## Tệp đã chỉnh giữ lại những gì?

Tệp tải xuống giữ nguyên nội dung phụ đề. Với WebVTT, các thiết lập của từng đoạn, kiểu hiển thị và vùng hiển thị được giữ lại. Mốc thời gian bên trong mỗi đoạn được điều chỉnh cùng với đoạn đó. Phần nằm trước 00:00 được cắt bỏ. Hai mốc đồng bộ giúp sửa độ lệch thay đổi đều trong cùng một bản dựng video. Nếu cần mở tệp ở định dạng hoặc bảng mã khác trước, hãy dùng **Trình chuyển đổi phụ đề**. Công cụ đọc tệp UTF-8 và tệp UTF-16 có dấu thứ tự byte (BOM), rồi lưu kết quả bằng UTF-8.
