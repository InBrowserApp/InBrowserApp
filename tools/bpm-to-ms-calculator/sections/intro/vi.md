## Cách đặt thời gian delay từ BPM

Nhập nhịp độ bản nhạc theo số phách mỗi phút (BPM). Bảng giả định **một phách là một nốt đen**. Tìm trường độ ở cột đầu và chọn thời gian để sao chép. Dán số vào plug-in delay đặt theo mili giây (ms), hoặc chỉnh trên pedal. Giá trị được làm tròn đến hai chữ số thập phân và sao chép bằng dấu chấm, không kèm đơn vị.

Nếu chỉ có bản ghi âm, hãy ước tính nhịp độ bằng [công cụ nhận diện BPM](/vi/tools/bpm-detector/). Bạn cũng có thể gõ theo [máy đếm nhịp trực tuyến](/vi/tools/metronome/).

## Thời gian delay cho nốt thường, chấm dôi và bộ ba

Một phút có 60.000 mili giây. Chia 60.000 cho BPM để có thời lượng nốt đen. Ở **120 BPM**, nốt đen dài **500 ms**. Nốt móc đơn (`1/8`) dài bằng một nửa.

- Nốt móc đơn thường dài **250 ms**.
- Nốt móc đơn chấm dôi thêm một nửa trường độ ban đầu, thành **375 ms**. Mỗi tiếng vang cách tiếng trước ba nốt móc kép.
- Ba nốt móc đơn trong bộ ba nằm trong một nốt đen. Mỗi nốt dài bằng hai phần ba nốt móc đơn thường, khoảng **166,67 ms**.

## Nếu một phách là nốt đen chấm dôi?

Kiểm tra đơn vị phách trên bản nhạc. Ví dụ, trong nhịp 6/8, 80 nốt đen chấm dôi mỗi phút tương đương **120 nốt đen mỗi phút**. Nhập 120 để có thời lượng đúng. Khi đó nốt đen chấm dôi (`1/4` trong cột chấm dôi) dài **750 ms**.
