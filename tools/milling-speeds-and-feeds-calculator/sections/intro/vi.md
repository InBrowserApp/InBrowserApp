## Cách tính tốc độ cắt và lượng chạy dao phay

Bắt đầu với tốc độ cắt và lượng chạy dao mỗi răng do nhà sản xuất dao khuyến nghị cho vật liệu và điều kiện cắt. Nhập đường kính cắt hữu hiệu và số răng tham gia cắt trong mỗi vòng. Với dao phay ngón bốn me tiêu chuẩn, nhập 4. Khi đổi đơn vị, giá trị đã nhập cũng được chuyển đổi, nên bạn có thể dùng bảng hệ inch trên máy CNC hệ mét.

### Từ tốc độ cắt đến tốc độ trục chính

Trong một vòng, lưỡi cắt đi được quãng đường `π × đường kính`. Với đường kính tính bằng mm và tốc độ cắt tính bằng m/min, dùng `RPM = 1000 × tốc độ cắt / (π × đường kính)`. Với inch và feet bề mặt mỗi phút (SFM), thay 1000 bằng 12.

Lượng chạy dao mỗi răng (thường gọi là chip load trong bảng thông số dao) là quãng đường dao tiến giữa hai răng cắt liên tiếp. Nhân với số răng hữu hiệu để được lượng chạy dao mỗi vòng, rồi nhân với tốc độ trục chính để được tốc độ chạy dao bàn máy theo mm/min hoặc inch mỗi phút (IPM).

### Nếu máy không đạt được giá trị mục tiêu?

Dao đường kính 10 mm ở tốc độ cắt 120 m/min cho khoảng 3819.72 RPM. Làm tròn xuống 3819 RPM, với bốn răng và 0.05 mm mỗi răng, tốc độ chạy dao là `3819 × 4 × 0.05 = 763.8 mm/min`.

Nếu tốc độ chạy dao giới hạn ở 600 mm/min, phải giảm trục chính xuống `600 / (4 × 0.05) = 3000 RPM` để giữ nguyên lượng chạy dao mỗi răng. Tốc độ cắt thực tế giảm còn khoảng 94.25 m/min. Nếu tốc độ tối đa của trục chính còn thấp hơn, giới hạn đó được ưu tiên.

Kiểm tra tốc độ tính được có cao hơn tốc độ tối thiểu của trục chính và tốc độ cắt thấp hơn có phù hợp với dao và phôi hay không. Chiều rộng cắt hướng kính, hiện tượng phoi mỏng, độ nhô dao và độ cứng vững của máy ảnh hưởng đến lượng chạy dao mỗi răng phù hợp. Máy tính không bù các yếu tố này.

Với các lỗ bố trí theo đường tròn, dùng [máy tính vòng tròn bu lông](/vi/tools/bolt-circle-calculator/) để tìm tọa độ tâm. Bạn cũng có thể [đo bản vẽ CAD](/vi/tools/cad-measurement/) trước khi gá đặt.
