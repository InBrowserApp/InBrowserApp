## Cách đổi tông bài hát

Chọn bản nhạc đệm hoặc thử tiếng chuông ba nốt. Đặt **Đổi cao độ (nửa cung)** và chọn **Đổi cao độ**. Dùng hai trình phát để so sánh bản gốc và bản đã đổi. Nếu các nốt cao nhất khó hát, hãy bắt đầu với −2 để hạ bài hát một cung.

Mỗi bước là một nửa cung. Từ C (Đô) đến D (Rê) là +2, từ C xuống B (Si) là −1. Mức +12 nâng mọi nốt lên một quãng tám. Âm tham chiếu cho biết một âm 440 Hz thay đổi thế nào theo cài đặt đã chọn; nó không đo tông của tệp.

## Nhịp độ có giữ nguyên không?

Công cụ thay đổi tần số theo `2^(n/12)`, trong đó `n` là mức thay đổi tính bằng nửa cung. Ở −12, âm 440 Hz thành 220 Hz. Công cụ bù thay đổi tốc độ bằng cách kéo giãn hoặc nén âm thanh theo thời gian. Nhịp giữ gần với tốc độ ban đầu, còn thời lượng có thể thay đổi đôi chút.

Hiệu ứng áp dụng cho toàn bộ bản phối, gồm giọng hát và trống. Mức thay đổi lớn có thể làm đổi tính chất giọng hoặc làm mờ các âm tấn công sắc nét. Để luyện chậm hơn ở cao độ gốc, dùng [công cụ đổi tốc độ âm thanh](/vi/tools/audio-speed-changer/).

## Có thể tải gì?

Trình duyệt xử lý rãnh âm thanh đầu tiên trên thiết bị và xuất WAV PCM 16 bit, 48 kHz, tối đa hai kênh. Đầu ra giới hạn 10 phút. Với bài hát dài hơn, hãy [cắt phần cần dùng](/vi/tools/audio-trimmer-merger/) trước. Nếu có tệp MIDI, dùng [công cụ chuyển tông MIDI](/vi/tools/midi-transposer/) để đổi nốt trực tiếp.
