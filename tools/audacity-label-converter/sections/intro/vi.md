## Chuyển nhãn Audacity thành dấu thời gian chương

Xuất một rãnh nhãn trong Audacity thành tệp TXT chuẩn. Mở tệp tại đây hoặc dán các dòng. Bộ chuyển đổi nhận dạng định dạng từ dòng đầu tiên không trống và giữ thứ tự ban đầu. Mọi thao tác chạy trong trình duyệt.

Trong [tệp nhãn Audacity chuẩn](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), tab phân cách số giây bắt đầu, số giây kết thúc và văn bản tùy chọn. Nhãn điểm có hai thời gian bằng nhau. Vùng có thời gian kết thúc muộn hơn. Vùng sau bắt đầu ở giây 65.25.

```text
65.250000	80.500000	Mẹo ghi âm
```

Kết quả là `01:05.25–01:20.5 Mẹo ghi âm`. Để có `01:05 Mẹo ghi âm` cho phần mô tả, chọn điểm bắt đầu theo giây nguyên. Thao tác này bỏ điểm kết thúc và làm tròn xuống. Giữ tệp gốc nếu cần thời gian chính xác.

## Nhập dấu thời gian vào Audacity

Dán mỗi dòng một mục, chẳng hạn `00:00 Chào mừng` hoặc `1:02:03 Câu hỏi`. Với vùng, nối hai thời gian bằng dấu gạch nối hoặc gạch ngang ngắn, không có khoảng trắng. Dùng tối đa sáu chữ số thập phân. Tải tệp TXT và nhập dưới dạng nhãn trong Audacity. Điểm bắt đầu chương trở thành nhãn điểm.

Dùng ký tự tab thực giữa các cột trong tệp nhãn. Dùng bản xuất chuẩn không có dòng tần số. Tệp âm thanh, tệp dự án và khối phụ đề SRT không thuộc định dạng này.

## Trước khi xuất bản chương

Với [chương YouTube](https://support.google.com/youtube/answer/9884579), bắt đầu tại `00:00`, cung cấp ít nhất ba dấu thời gian tăng dần và dành ít nhất mười giây cho mỗi chương, kể cả chương cuối. Kiểm tra thời lượng cuối với video. Để tạo ghi chú chương trình podcast và JSON, gửi điểm bắt đầu chương tới [Trình tạo chương podcast](/vi/tools/podcast-chapter-generator/).
