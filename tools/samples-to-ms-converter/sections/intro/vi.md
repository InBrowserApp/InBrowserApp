## Một mẫu âm thanh dài bao nhiêu mili giây?

Ở 48 kHz, một mẫu dài khoảng 0,020833 ms và ở 44,1 kHz khoảng 0,022676 ms. Dùng tần số lấy mẫu của dự án theo hertz như `48000`. Với stereo, hãy đếm khung mẫu. Mẫu trái và phải cùng thời điểm tính là một khung.

Đổi mẫu sang mili giây bằng cách nhân số mẫu với 1.000 rồi chia tần số lấy mẫu. Độ trễ 480 mẫu ở 48 kHz là `480 × 1000 / 48000 = 10 ms`. Kiểm tra phần mềm đã bù độ trễ chưa trước khi di chuyển clip.

## Đổi mili giây sang mẫu

Nhân thời gian mili giây với tần số lấy mẫu rồi chia 1.000. Với chỉnh sửa 5 ms ở 44,1 kHz, kết quả là `5 × 44100 / 1000 = 220.5` mẫu. Trình chỉnh sửa di chuyển clip theo mẫu nguyên cần giá trị làm tròn. Công cụ làm tròn trường hợp đúng giữa lên 221 mẫu, tương đương khoảng 5,011338 ms.

Với delay theo nhịp độ, dùng [công cụ đổi BPM sang mili giây](/vi/tools/bpm-to-ms-calculator/) trước rồi nhập thời lượng vào đây.

## Bộ đệm âm thanh thêm bao nhiêu độ trễ?

Bộ đệm 256 mẫu ở 48 kHz chứa khoảng 5,333 ms âm thanh. Giảm một nửa kích thước bộ đệm làm thời gian đó giảm một nửa và máy tính có ít thời gian xử lý mỗi khối hơn. Nếu nghe tiếng tách hoặc mất âm, hãy thử bộ đệm lớn hơn.

Bảng chỉ hiển thị một bộ đệm. Thu và nghe kiểm âm có thể liên quan đến bộ đệm đầu vào và đầu ra, bộ chuyển đổi, trình điều khiển và plug-in. Để biết độ trễ khứ hồi thực tế, hãy đo bản ghi loopback. Để tính dung lượng ghi, dùng [công cụ tính kích thước tệp âm thanh](/vi/tools/audio-file-size-calculator/).
