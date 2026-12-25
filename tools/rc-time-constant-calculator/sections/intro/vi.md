## Tụ điện mất bao lâu để nạp?

Nhập điện trở và điện dung, rồi chọn nạp hoặc xả. Đặt thời gian trôi qua để xem điện áp tụ tại thời điểm đó. Nhập điện áp mục tiêu để tìm độ trễ trước khi mạch đạt ngưỡng. Hai giá trị này độc lập.

Hằng số thời gian RC là `τ = R × C`. Dùng ohm và farad để nhận kết quả theo giây. Với **10 kΩ và 100 µF**, hằng số thời gian là **1 s**. Tăng gấp đôi một trong hai linh kiện sẽ tăng gấp đôi thời gian đạt cùng tỷ lệ thay đổi điện áp.

- **Nạp** từ 0 về nguồn không đổi theo `V(t) = Vs × (1 − exp(−t/τ))`. Với nguồn 5 V, tụ đạt khoảng 3,161 V sau 1 s và đạt 3,3 V sau khoảng 1,079 s.
- **Xả** qua điện trở theo `V(t) = V₀ × exp(−t/τ)`. Bắt đầu từ 5 V, còn khoảng 1,839 V sau 1 s. Theo cả hai chiều, đạt nửa mức thay đổi mất khoảng 0,693 s trong ví dụ này.

## Vì sao dùng năm hằng số thời gian?

Sau một hằng số thời gian, khoảng 63,2% thay đổi điện áp hoàn tất; sau năm lần là khoảng 99,33%. Đường cong lý tưởng tiệm cận điện áp cuối, nên chọn mục tiêu nằm giữa 0 và điện áp đầy đủ, không gồm hai đầu mút.

Với độ trễ RC, dùng ngưỡng chuyển mạch đầu vào từ bảng dữ liệu thiết bị. Mô hình giả định điện trở và điện dung không đổi, không rò rỉ hoặc tải thêm. Sai số linh kiện và tải có thể thay đổi độ trễ. Xem tần số cắt và pha tại [biểu đồ Bode RC và RLC](../rc-rlc-bode-plot/).
