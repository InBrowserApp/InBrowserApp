## Nên đặt dầm chữ nhật theo hướng nào?

Một tiết diện chữ nhật đặc rộng 50 mm và cao 100 mm có diện tích 5.000 mm². Mô men quán tính tiết diện quanh trục ngang khoảng 4.166.667 mm⁴. Khi đặt nằm, diện tích không đổi nhưng giá trị quanh trục ngang giảm còn khoảng 1.041.667 mm⁴. Với cùng vật liệu, dầm đặt đứng có độ cứng chống uốn quanh trục đó gấp bốn lần.

Chọn tiết diện và nhập **kích thước ngoài** bằng cùng một đơn vị. Với ống, nhập chiều dày một thành. Với dầm chữ I, dùng chiều rộng toàn bộ cánh và chiều cao tổng gồm cả hai cánh. Hình vẽ cho thấy trục x nằm ngang và trục y thẳng đứng đi qua trọng tâm tiết diện.

## Cách tính Ix và Iy

Mô men quán tính tiết diện gán trọng số cho mỗi phần diện tích nhỏ theo bình phương khoảng cách từ phần đó đến trục. Vật liệu càng xa trục càng đóng góp nhiều hơn. Điều này giải thích vì sao dầm chữ I có cánh rộng. Kết quả có đơn vị chiều dài lũy thừa bốn. Mô men quán tính khối lượng mô tả khả năng chống gia tốc góc và cần thông tin về khối lượng.

- Hình chữ nhật rộng b và cao h có `Ix = b h³ / 12` và `Iy = h b³ / 12`.
- Hình tròn đặc đường kính D có `Ix = Iy = π D⁴ / 64`.
- Với ống, lấy hình ngoài trừ phần rỗng ở giữa. Trừ hai lần chiều dày thành khỏi mỗi kích thước ngoài để tìm kích thước phần rỗng.
- Với tiết diện chữ I đối xứng, lấy hình chữ nhật bao ngoài trừ hai phần rỗng bên cạnh và tính đến khoảng cách của chúng đến trục y.

## Mô đun chống uốn cho biết điều gì?

Chia mô men quán tính tiết diện cho khoảng cách đến thớ ngoài cùng. Với các tiết diện đối xứng này, `Sx = 2 Ix / h` và `Sy = 2 Iy / b`. Với hình tròn, dùng đường kính cho cả hai kích thước. Trong trường hợp uốn đàn hồi đơn giản quanh một trục chính, độ lớn ứng suất uốn cực đại là `|M| / S`. Mô men tính bằng N·mm chia cho mô đun tính bằng mm³ cho kết quả N/mm², tương đương MPa.

Dùng [công cụ tính phản lực dầm](../beam-reaction-calculator/) để tìm phản lực gối trước khi tính mô men uốn. Với thép hình cán thực tế, hãy tra bảng của nhà sản xuất để biết bán kính góc và góc lượn. Chỉ dựa vào hình học thì không thể xác định tải trọng an toàn.
