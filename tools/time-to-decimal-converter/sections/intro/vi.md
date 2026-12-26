## Đổi bảng chấm công sang giờ thập phân

Dán mỗi khoảng thời gian vào một dòng. Có thể kết hợp giờ phút, giờ có giây và giờ thập phân trong cùng cột. Sao chép một trong hai cột kết quả về bảng tính. Dòng trống giữ nguyên và mỗi dòng được chuyển riêng.

Ví dụ **7:30 là 7,5 giờ** vì 30 phút là nửa giờ. Nhập 7,30 dưới dạng thập phân nghĩa là 7 giờ 18 phút. Dấu hai chấm ngăn cách đơn vị thời gian; dấu thập phân biểu thị phần lẻ của giờ.

## Cách chuyển đổi hai chiều

- Từ thời gian sang thập phân: chia phút cho 60 và giây cho 3.600 rồi cộng vào giờ. Với `2:15:36`, kết quả là `2 + 15/60 + 36/3600 = 2,26` giờ.
- Từ thập phân sang thời gian: nhân 3.600 rồi làm tròn đến giây gần nhất. 7,25 giờ là 26.100 giây hay `7:15:00`.
- Ca dài và điều chỉnh: `27:15` cho 27,25 giờ, khoản trừ `-0:30` cho −0,5 giờ. Trong bảng tính, dùng định dạng thời gian đã trôi qua `[h]:mm:ss` để hiển thị giờ vượt 24.

## Làm tròn để tính phí và lương

Cột thập phân dùng tối đa số chữ số đã chọn. Bốn chữ số giữ được số giây nguyên khi đổi lại. Với hai chữ số, một phút làm tròn thành 0,02 giờ, đổi lại thành 72 giây. Cột thời gian luôn dùng đầu vào gốc.

Để tính tổng, dùng [công cụ cộng thời gian](/vi/tools/time-adder/) trước khi làm tròn. Với giờ bắt đầu, kết thúc và nghỉ, dùng [công cụ tính giờ làm việc](/vi/tools/work-hours-calculator/).
