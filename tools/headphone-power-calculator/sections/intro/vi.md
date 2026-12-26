## Tai nghe cần bao nhiêu công suất?

Tìm độ nhạy và trở kháng danh định của tai nghe có dây. Chọn đơn vị độ nhạy trên bảng thông số. **dB/mW** cho mức áp suất âm (SPL) tại 1 miliwatt. **dB/V** cho mức tại 1 vôn RMS. Lựa chọn xác định cách hiểu số đã nhập và kết quả hiển thị độ nhạy tương đương theo đơn vị còn lại. Nếu thông số chỉ ghi dB, hãy hỏi nhà sản xuất xem độ nhạy được đo ở 1 mW hay 1 V.

Nhập mức mục tiêu và dự phòng cho đỉnh ngắn. Ví dụ 80 dB SPL với dự phòng 20 dB cần đầu ra có khả năng đạt 100 dB SPL. Đây là ví dụ chọn ampli. Tiếp xúc lâu với mức âm cao có thể gây hại thính giác.

## Từ độ nhạy sang miliwatt và vôn

Tai nghe 100 dB/mW và 32 Ω cần **1 mW mỗi kênh** để đạt 100 dB SPL, tương ứng khoảng 0,179 V RMS và 5,59 mA RMS. Độ nhạy tương đương là 114,95 dB/V. Cùng trở kháng, tai nghe 100 dB/V cần 1 V RMS hoặc 31,25 mW để đạt mức đó.

Gọi R là trở kháng theo ohm và L là SPL mục tiêu cộng dự phòng. Với độ nhạy S theo dB/mW, tính công suất P theo miliwatt. Với dB/V, trước tiên trừ `10 × log₁₀(1000 / R)` khỏi thông số để được S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## So sánh DAC hoặc ampli tai nghe

So sánh với thông số công suất mỗi kênh của ampli tại cùng trở kháng. Công suất ở 32 Ω không đủ cho biết điện áp ampli cấp ở 300 Ω. Điện áp và dòng điện là giá trị RMS tương đương ở mức đã chọn. Đỉnh tức thời của dạng sóng có thể cao hơn.

Ước tính coi tai nghe là tải thuần trở. Trở kháng và độ nhạy có thể thay đổi theo tần số, độ vừa và phương pháp đo. Kết quả không đo mức phơi nhiễm thực tế hay dự đoán vị trí núm âm lượng. Dùng [công cụ tính định luật Ohm](/vi/tools/ohms-law-calculator/) để kiểm tra thông số điện hoặc [công cụ tính decibel](/vi/tools/decibel-calculator/) để cộng các mức âm độc lập.
