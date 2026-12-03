## Cách kiểm tra sticker động LINE

Chọn ảnh PNG động để xem mục nào đạt yêu cầu và mục nào cần điều chỉnh. Chọn **Phát ảnh động** để xem chuyển động, sau đó chọn **Hiện khung hình đầu tiên** để xem ảnh tĩnh. Công cụ kiểm tra ngay trong trình duyệt.

## Yêu cầu về APNG cho sticker động LINE

- **Định dạng và dung lượng.** Gửi tệp `.png` động ở chế độ RGB hoặc RGBA, dung lượng tối đa 1 MB. Khung vẽ sticker tối đa **320 × 270 px** và ít nhất một cạnh dài từ **270 px**. Chẳng hạn, 320 × 240 px đạt yêu cầu, còn 256 × 256 px thì quá nhỏ.
- **Khung hình và thời lượng.** Dùng **5–20 khung hình** và **1–4 lượt phát**. Mỗi lượt phải dài đúng 1, 2, 3 hoặc 4 giây. Tổng thời gian phát tối đa là 4 giây. Ví dụ, 10 khung hình với 100 mili giây mỗi khung cho một lượt dài 1 giây, nên 4 lượt vừa đủ 4 giây. Cần ít nhất hai khung hình khác nhau rõ ràng.
- **Nền trong suốt.** Công cụ tìm điểm ảnh hoàn toàn trong suốt trong mỗi khung hình hiển thị. Hãy dùng bản xem trước để kiểm tra phần xung quanh hình vẽ có thật sự trong suốt. LINE dùng khung hình đầu tiên làm ảnh tĩnh trong Cửa hàng sticker, vì vậy hãy chọn một hình có thể tự thể hiện nội dung.

Công cụ kiểm tra từng ảnh sticker. Hãy xem [hướng dẫn của LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) và [quy định chi tiết về thời gian phát](https://creator.line.me/en/guideline/animationsticker/detail/) để biết yêu cầu đối với ảnh chính, biểu tượng tab trò chuyện, bộ sticker và nội dung gửi duyệt.

## Nếu APNG vẫn lớn hơn 1 MB thì sao?

Thử dùng [Trình nén APNG](/vi/tools/apng-compressor/) để giảm dung lượng tệp xuống dưới 1 MB mà vẫn giữ nguyên điểm ảnh và thời lượng.

Trong trình chỉnh sửa ảnh động, hãy đơn giản hóa hiệu ứng nhiều chi tiết, vùng chuyển màu hoặc vùng chuyển động rộng. Thử giảm số khung hình nhưng giữ lại ít nhất 5 khung, rồi điều chỉnh thời lượng từng khung cho đúng quy cách. Xuất lại tệp RGB hoặc RGBA với nền trong suốt rồi kiểm tra lại. Nếu tệp nguồn là GIF, hãy dùng [Trình chuyển đổi GIF sang APNG](/vi/tools/gif-to-apng-converter/) trước. Nếu đã có ảnh riêng cho từng khung hình, hãy dùng [Trình tạo APNG](/vi/tools/apng-maker/).
