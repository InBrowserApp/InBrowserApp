## Điện áp thực tế tại đèn 12 V là bao nhiêu?

Nhập điện áp nguồn khi có tải, dòng điện thiết bị tiêu thụ và **chiều dài cáp tính riêng lượt đi** từ nguồn đến thiết bị. Chọn vật liệu lõi dây rồi nhập tiết diện phần kim loại theo mm² hoặc chọn cỡ dây theo tiêu chuẩn Mỹ (AWG). Không tính lớp cách điện.

Ví dụ, một bóng đèn 12 V tiêu thụ dòng điện 5 A qua cáp đồng dài 10 m có tiết diện lõi 2,5 mm². Tính cả dây đi và dây về, dòng điện đi qua tổng cộng 20 m dây dẫn. Điện trở vòng dây là 0,13792 Ω. Độ sụt áp trên cáp là 0,6896 V (khoảng 5,75%), nên điện áp tại đèn còn khoảng 11,31 V. Tổng công suất hao phí trên hai dây là 3,448 W.

## Cách tính điện trở và công suất hao phí trên cáp điện một chiều

Với hai dây dẫn giống nhau, điện trở vòng dây được tính theo công thức `R = 2 × ρ × L / A`. Trong đó, L là chiều dài từ nguồn đến tải tính bằng mét và A là tiết diện của một lõi dây tính bằng mm². Công cụ dùng điện trở suất ρ gần đúng ở 20 °C là 0,01724 Ω·mm²/m đối với đồng và 0,02826 Ω·mm²/m đối với nhôm. Một foot bằng 0,3048 m. Số AWG càng nhỏ thì tiết diện dây dẫn càng lớn.

Theo định luật Ohm, độ sụt áp là `ΔV = I × R`. Bạn có thể kiểm tra phép tính này bằng [Máy tính định luật Ohm](/vi/tools/ohms-law-calculator/). Để tính tỷ lệ phần trăm, lấy độ sụt áp chia cho điện áp nguồn rồi nhân với 100. Lấy điện áp nguồn trừ đi độ sụt áp để tìm điện áp tại tải. Công suất hao phí trên cáp là `P = I² × R`. Khi điện trở cáp không đổi, dòng điện tăng gấp đôi thì công suất hao phí tăng gấp bốn.

## Những yếu tố nào có thể làm thay đổi điện áp thực tế?

Phép tính giả định dòng điện một chiều có cường độ không đổi và chỉ có một tải ở cuối đường dây. Dây dẫn nóng lên, đầu nối và mối nối đều có thể làm tăng điện trở. Thiết bị có bộ điều chỉnh điện áp có thể tiêu thụ dòng điện lớn hơn khi điện áp giảm. Hãy kiểm tra điện áp đầu vào tối thiểu của thiết bị và đo điện áp tại các đầu cực của thiết bị khi có tải.

Dùng [Công cụ đổi watt sang ampe](/vi/tools/watts-to-amps-calculator/) để ước tính dòng điện từ công suất đầu vào DC hoặc [Máy tính thời gian dùng pin](/vi/tools/battery-runtime-calculator/) để ước tính thời gian hoạt động. Trước khi chọn cáp, hãy kiểm tra riêng dòng điện định mức, biện pháp bảo vệ và các quy định lắp đặt điện tại địa phương.
