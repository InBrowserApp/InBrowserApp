## Cách đổi dBu và dBV sang vôn

So sánh mức đầu ra của giao diện âm thanh với thông số đầu vào của bàn trộn hoặc ampli. Nhập mức theo đơn vị gốc hoặc sửa điện áp RMS để tính từ số đo.

Cả hai thang đều mô tả tỷ số điện áp. Công cụ dùng mốc làm tròn phổ biến **0,775 V RMS cho 0 dBu** và **1 V RMS cho 0 dBV**. Một số thông số dùng mốc lịch sử khoảng 0,7746 V cho dBu nên các chữ số cuối có thể khác.

- Từ dBu: `V RMS = 0.775 × 10^(dBu / 20)`.
- Từ dBV: `V RMS = 10^(dBV / 20)`.
- Từ điện áp: `level = 20 × log₁₀(V RMS / reference)`. Không có mức decibel hữu hạn cho 0 vôn.

## +4 dBu và −10 dBV khác nhau thế nào?

Mức đường truyền danh định chuyên nghiệp **+4 dBu** khoảng **1,228 V RMS**. Mức tiêu dùng phổ biến **−10 dBV** khoảng **0,316 V RMS**. Chênh lệch khoảng **11,79 dB** do điện áp tham chiếu khác nhau. Kiểm tra riêng mức đầu vào tối đa khi đánh giá hiện tượng clipping.

## Đọc sóng sin trên máy hiện sóng

Với sóng sin có tâm tại 0, điện áp đỉnh bằng RMS nhân `√2`, còn điện áp đỉnh-đỉnh bằng hai lần giá trị đỉnh. Sóng **2 Vpp** có đỉnh **1 V** và điện áp RMS khoảng **0,707 V**. Nhạc và dạng sóng khác có thể có tỷ số đỉnh trên RMS khác.

Giá trị dBFS kỹ thuật số cần hiệu chuẩn từ giao diện để ra điện áp tương tự. Áp suất âm dB SPL cũng phụ thuộc bộ chuyển đổi. Để ước tính công suất trên tải thuần trở, dùng [công cụ tính định luật Ohm](/vi/tools/ohms-law-calculator/) với điện áp RMS và điện trở. Với tai nghe, xem [công cụ tính công suất tai nghe](/vi/tools/headphone-power-calculator/).
