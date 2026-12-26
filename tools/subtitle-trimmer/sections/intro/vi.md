## Cách cắt phụ đề cho đoạn video

Khi cắt một đoạn từ bản ghi dài hơn, tệp phụ đề gốc vẫn dùng dòng thời gian của toàn bộ bản ghi. Chọn tệp SRT hoặc WebVTT rồi nhập cùng thời gian bắt đầu và kết thúc đã dùng trong trình chỉnh sửa video. Hãy nhập vị trí kết thúc trên dòng thời gian gốc, không phải độ dài đoạn. Để trống điểm cuối để giữ tất cả nội dung sau điểm đầu.

Kiểm tra dấu thời gian mới và tải tệp xuống. Với trình phát tìm phụ đề theo tên, hãy đặt video và phụ đề trong cùng thư mục với tên khớp nhau, ví dụ `demo.mp4` và `demo.srt`.

## Điều gì xảy ra tại điểm cắt?

Với đoạn từ **01:30 đến 02:00**, phụ đề tại 01:32–01:35 sẽ xuất hiện tại 00:02–00:05. Hai giây đầu không có phụ đề được giữ lại. Bạn cũng có thể nhập số giây với tối đa ba chữ số thập phân, nên 90.5 và 01:30.500 là cùng một thời điểm.

Phụ đề từ 01:29 đến 01:31 được giữ lại từ 00:00 đến 00:01. Phụ đề kết thúc đúng 01:30 hoặc bắt đầu đúng 02:00 sẽ bị loại. Toàn bộ văn bản của phụ đề vượt qua điểm cắt được giữ lại; hãy đối chiếu với âm thanh.

## Định dạng tệp và thời gian

Tệp tải xuống dùng UTF-8 và giữ định dạng phụ đề gốc. Các mục SRT được đánh số lại từ 1. Tệp WebVTT độc lập giữ mã định danh và vị trí của cue. Các đoạn phát trực tuyến có X-TIMESTAMP-MAP cần được chuyển sang dòng thời gian độc lập trước.

Dùng [Cắt video](/vi/tools/video-trimmer/) để cắt video. Nếu phụ đề dần lệch khi phát, hãy dùng [Đồng bộ thời gian phụ đề](/vi/tools/subtitle-drift-fixer/) để sửa độ lệch.
