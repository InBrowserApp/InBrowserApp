## Một giờ âm thanh chiếm bao nhiêu dung lượng?

Một giờ PCM stereo ở 48 kHz và 24 bit dùng **1036,8 MB** dữ liệu âm thanh. Một giờ MP3 có tổng bitrate 128 kbps dùng khoảng **57,6 MB**. Để lập kế hoạch ghi âm, chọn **Thời gian ghi âm** và nhập dung lượng trống trên máy ghi hoặc thẻ nhớ.

## Cách tính dung lượng tệp WAV

Với PCM không nén, nhân số mẫu mỗi giây với số bit được lưu trên mỗi mẫu và số kênh. Nhân tiếp với thời lượng tính bằng giây rồi chia cho 8 để đổi bit sang byte.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` byte

Tính tất cả các kênh được ghi. Bốn micrô mono cùng một bản trộn stereo riêng tạo thành sáu kênh. Nếu máy ghi lưu 24 bit hợp lệ trong vùng chứa 32 bit, hãy chọn 32. Nếu đã có tệp mẫu, hãy kiểm tra mã hóa bằng [công cụ xem thông tin phương tiện](/vi/tools/media-info-viewer/).

## Tôi có thể ghi âm trong bao lâu?

Chia số byte còn trống cho số byte mỗi giây. Theo hệ thập phân, 1 GB bằng 1000 MB, còn 1 GiB bằng 1024 MiB. Một MiB gồm 1048576 byte. Ở 128 kbps, 1 GB chứa được khoảng **17 giờ 21 phút** âm thanh, chưa tính phần dữ liệu phụ. Kiểm tra giới hạn kích thước tệp và phiên ghi của máy, đồng thời dành chỗ cho siêu dữ liệu.

Với MP3, AAC hoặc Opus, dùng tổng bitrate của tất cả các kênh. Với bitrate biến đổi, mức trung bình phụ thuộc vào âm thanh. Dung lượng FLAC cũng thay đổi theo nội dung. Dùng mức trung bình từ bản ghi tương tự để ước tính dung lượng.
