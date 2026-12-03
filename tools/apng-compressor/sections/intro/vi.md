## Cách nén APNG

Chọn ảnh PNG động có phần mở rộng `.png` hoặc `.apng`. Công cụ kiểm tra tệp ngay khi mở và cho xem trước ảnh động trên nền ô vuông. Chọn **Nén APNG** để tối ưu tệp, sau đó so sánh dung lượng trước và sau khi nén. Chọn **Tải PNG** để lưu theo phần mở rộng mà LINE yêu cầu. Tệp được xử lý ngay trong trình duyệt.

APNG (PNG động) lưu được nhiều khung hình, đồng thời giữ nền trong suốt và các cạnh bán trong suốt. Nén không mất dữ liệu đóng gói lại dữ liệu hình ảnh, giữ nguyên điểm ảnh, kích thước khung vẽ, thời lượng từng khung hình và số lượt phát. Nếu tệp đã được tối ưu tốt, công cụ giữ lại bản gốc và cho phép tải bản sao PNG.

## Yêu cầu về APNG cho sticker động LINE

- **Định dạng và dung lượng.** Gửi tệp `.png` động ở chế độ RGB hoặc RGBA, dung lượng tối đa 1 MB. Khung vẽ sticker tối đa **320 × 270 px** và ít nhất một cạnh dài từ **270 px**. Chẳng hạn, 320 × 240 px đạt yêu cầu, còn 256 × 256 px thì quá nhỏ.
- **Khung hình và thời lượng.** Dùng **5–20 khung hình** và **1–4 lượt phát**. Mỗi lượt phải dài đúng 1, 2, 3 hoặc 4 giây. Tổng thời gian phát tối đa là 4 giây. Ví dụ, 10 khung hình với 100 mili giây mỗi khung cho một lượt dài 1 giây, nên 4 lượt vừa đủ 4 giây. Cần ít nhất hai khung hình khác nhau rõ ràng.
- **Nền trong suốt.** Công cụ tìm điểm ảnh hoàn toàn trong suốt trong mỗi khung hình hiển thị. Hãy dùng bản xem trước để kiểm tra phần xung quanh hình vẽ có thật sự trong suốt. LINE dùng khung hình đầu tiên làm ảnh tĩnh trong Cửa hàng sticker, vì vậy hãy chọn một hình có thể tự thể hiện nội dung.

Công cụ kiểm tra từng ảnh sticker. Hãy xem [hướng dẫn của LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) và [quy định chi tiết về thời gian phát](https://creator.line.me/en/guideline/animationsticker/detail/) để biết yêu cầu đối với ảnh chính, biểu tượng tab trò chuyện, bộ sticker và nội dung gửi duyệt.

## Nếu APNG vẫn lớn hơn 1 MB thì sao?

Trong trình chỉnh sửa ảnh động, hãy đơn giản hóa hiệu ứng nhiều chi tiết, vùng chuyển màu hoặc vùng chuyển động rộng. Thử giảm số khung hình nhưng giữ lại ít nhất 5 khung, rồi điều chỉnh thời lượng từng khung cho đúng quy cách. Xuất lại tệp RGB hoặc RGBA với nền trong suốt rồi kiểm tra lại. Nếu tệp nguồn là GIF, hãy dùng [Trình chuyển đổi GIF sang APNG](/vi/tools/gif-to-apng-converter/) trước. Nếu đã có ảnh riêng cho từng khung hình, hãy dùng [Trình tạo APNG](/vi/tools/apng-maker/).
