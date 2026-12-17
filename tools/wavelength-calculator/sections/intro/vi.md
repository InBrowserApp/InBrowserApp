## Đổi tần số sang bước sóng

Chọn đại lượng cần tính rồi nhập hai giá trị còn lại. Hãy kiểm tra đơn vị bên cạnh mỗi số. Khi bạn đổi đơn vị đầu vào, công cụ giữ nguyên số đã nhập và áp dụng đơn vị mới. Khi bạn đổi đơn vị đầu ra, công cụ quy đổi kết quả sang đơn vị đó.

Bước sóng (λ) là khoảng cách giữa hai đỉnh sóng liên tiếp. Tần số (f) là số dao động trong một giây, đo bằng héc (Hz). Tốc độ truyền sóng (v) là tốc độ di chuyển của một đỉnh sóng. Trong hệ SI, lấy tốc độ tính bằng mét trên giây chia cho tần số tính bằng héc sẽ được bước sóng tính bằng mét.

- **Bước sóng** `λ = v / f`
- **Tần số** `f = v / λ`
- **Tốc độ truyền sóng** `v = f × λ`

Chu kỳ `T = 1 / f` là thời gian để hoàn thành một dao động. Âm có tần số 1 kHz thực hiện 1.000 dao động mỗi giây nên mỗi dao động kéo dài 1 ms.

## Chọn tốc độ phù hợp với môi trường truyền sóng

Trong chân không, sóng vô tuyến và ánh sáng nhìn thấy truyền đi với tốc độ chính xác là 299.792.458 m/s. Ở tần số 100 MHz, bước sóng là 2,99792458 m, xấp xỉ 3 m. Với ánh sáng trong thủy tinh hoặc tín hiệu trong cáp, hãy chọn “Tự nhập tốc độ” và nhập vận tốc pha ở tần số cần xét.

Với âm thanh trong không khí ở 20 °C, công cụ dùng tốc độ truyền âm xấp xỉ 343 m/s. Âm có tần số 1 kHz có bước sóng 0,343 m, tức 34,3 cm. Nhiệt độ và môi trường truyền âm đều ảnh hưởng đến tốc độ âm. Khi tần số không đổi, tốc độ càng thấp thì bước sóng càng ngắn.

## Kiểm tra đơn vị và độ chính xác

1 MHz bằng một triệu Hz và 1 nm bằng một phần tỷ mét. Ví dụ, để tính tần số của ánh sáng xanh lục trong chân không, hãy chọn “Tần số” và “Ánh sáng trong chân không”, sau đó nhập bước sóng 532 nm. Kết quả xấp xỉ 563,52 THz. Công cụ làm tròn kết quả đến tối đa 10 chữ số có nghĩa.

Hãy thử [Trình tạo tín hiệu kiểm tra âm thanh](/vi/tools/audio-test-signal-generator/) để nghe âm ở tần số bạn chọn hoặc dùng công cụ [Tính tần số cộng hưởng phòng](/vi/tools/room-mode-calculator/) để tìm hiểu về sóng đứng trong phòng.
