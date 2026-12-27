## Ống mất bao nhiêu áp suất?

Nhập lưu lượng thể tích đã biết, đường kính trong thực tế và chiều dài ống thẳng. Độ nhám tuyệt đối dùng đơn vị chiều dài. Kích thước danh nghĩa có thể khác đường kính trong; ăn mòn hoặc cặn có thể làm ống cũ nhám hơn. Với thành ống nhẵn về thủy lực, nhập độ nhám bằng 0.

Ví dụ nước 20 °C chảy 60 L/min qua ống dài 10 m, đường kính trong 25 mm và độ nhám 0,0015 mm có vận tốc trung bình khoảng 2,04 m/s. Độ sụt áp là **17,43 kPa**, tương đương tổn thất cột nước **1,78 m**. Cùng lưu lượng, chiều dài gấp đôi làm tổn thất gấp đôi.

## Phương trình Darcy–Weisbach

Chia lưu lượng cho diện tích tiết diện để được vận tốc v. Độ sụt áp theo pascal là `Δp = f × (L/D) × ρv²/2`, với chiều dài L và đường kính D tính bằng m, khối lượng riêng ρ bằng kg/m³ và vận tốc bằng m/s. Chia cho ρ và 9,80665 m/s² để được tổn thất cột áp tính bằng mét chất lỏng đang chảy.

[Số Reynolds](/vi/tools/reynolds-number-calculator/) là `Re = ρvD/μ`. Chia độ nhớt động lực μ theo mPa·s cho 1.000 để đổi sang Pa·s. Ví dụ nước dùng 998,2 kg/m³ và 1,002 mPa·s. Với chất lỏng hoặc nhiệt độ khác, đổi cả hai tính chất.

- Dưới 2.300, hệ số ma sát Darcy là `64/Re`.
- Từ 2.300 đến 4.000, nhiễu loạn có thể đổi chế độ dòng chảy nên công cụ không đưa ra ước tính tổn thất.
- Trên 4.000, công cụ giải phương trình Colebrook bằng Re và tỷ số độ nhám trên đường kính. Hệ số Darcy gấp bốn lần hệ số Fanning.

## Có tính co nối hay thay đổi cao độ không?

Ước tính áp dụng cho dòng chảy ổn định, phát triển đầy đủ của chất lỏng Newton trong ống tròn đầy, đường kính không đổi. Độ nhám tương đối giới hạn ở 5%. Hãy cộng riêng tổn thất van và phụ kiện. Dùng [công cụ tính áp suất thủy tĩnh](/vi/tools/hydrostatic-pressure-calculator/) để tính cao độ. Nếu biết vận tốc thay vì lưu lượng, dùng [công cụ tính lưu lượng ống](/vi/tools/pipe-flow-rate-calculator/).
