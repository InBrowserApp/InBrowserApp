## Tìm tần số của một nốt

Nhập tên nốt, tần số tính bằng hertz hoặc số nốt MIDI. Hai trường còn lại sẽ cập nhật khi bạn nhập. Dùng chữ cái từ A đến G theo sau là số quãng tám. Với phím đen trên đàn piano, bạn có thể nhập dấu thăng hoặc dấu giáng. Ví dụ, `F#4` và `Gb4` có cùng cao độ trong bình quân luật.

Khi A4 được đặt ở 440 Hz, nốt Đô giữa là `C4`, nốt MIDI 60, có tần số khoảng 261.626 Hz. Một số phần mềm âm nhạc gọi nốt Đô giữa là C3 hoặc C5. Dùng số MIDI 60 để so sánh cùng một phím giữa các chương trình.

## Độ lệch theo cent có nghĩa là gì?

Nhập 445 Hz khi A4 ở 440 Hz. Nốt gần nhất là A4 và đầu vào cao hơn khoảng 19.56 cent. Giá trị âm nghĩa là đầu vào thấp hơn nốt đó. Một bán cung bằng 100 cent.

Đặt tần số chuẩn A4 từ 400 đến 480 Hz cho phù hợp với nhạc cụ hoặc buổi chơi. Giá trị được chỉnh sửa gần nhất giữ nguyên trong khi các giá trị khác thay đổi. Để đo âm thanh bằng micrô, hãy dùng [bộ lên dây chromatic](/vi/tools/chromatic-tuner/).

## Cách chuyển số MIDI sang hertz

Trong hệ bình quân luật 12 âm, tăng 12 bán cung làm tần số tăng gấp đôi. Với số MIDI n, tần số tính bằng hertz là `A4 × 2^((n − 69) / 12)`, trong đó A4 là tần số chuẩn. MIDI 69 là A4 và MIDI 81 là A5.

Với tần số f, phép tính ngược là `69 + 12 × log₂(f / A4)`. Số nguyên gần nhất cho biết nốt. Phần lẻ còn lại của bán cung nhân với 100 cho độ lệch cent có dấu. Máy tính này chấp nhận cao độ có số MIDI gần nhất từ 0 đến 127, tức C−1 đến G9.
