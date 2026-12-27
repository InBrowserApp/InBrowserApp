## Cách đọc số hiệp đã ném

Dùng cột IP trong bảng thống kê bóng chày hoặc bóng mềm. Mỗi out bằng một phần ba hiệp. `5.2` nghĩa là năm hiệp trọn vẹn và hai out, tức **17 out**. Dùng `0.1` cho một out và `0.2` cho hai out. Ba out kết thúc một hiệp, vì vậy sau out tiếp theo ở `5.2`, hãy nhập `6.0`.

Khi gộp các trận, hãy cộng số out trước. Ví dụ `5.2` và `1.2` là 22 out, được ghi là `7.1`. Cộng từng số liệu khác của cùng các trận rồi tính chỉ số từ tổng đó. Lấy trung bình ERA của từng trận sẽ đặt trọng số quá lớn cho những lần ném ngắn.

## Cách tính ERA và WHIP

Với **ERA**, dùng điểm tự trách (ER) trong thống kê chính thức. Tổng điểm đối thủ ghi được (R) có thể bao gồm điểm không tự trách. Nhân ER với số hiệp cơ sở của giải rồi chia cho số hiệp đã ném. Với 2 điểm tự trách trong 17 out, ERA theo chín hiệp là `2 × 9 × 3 / 17 = 3.18`. Chọn bảy hoặc sáu nếu giải dùng cơ sở đó, kể cả khi trận đấu kéo dài hoặc kết thúc sớm.

Với **WHIP**, cộng walk (BB) và hit cho phép (H), rồi chia cho số hiệp đã ném. Tính cả walk có chủ ý và loại trừ người đánh bóng bị bóng ném trúng. Bốn hit và hai walk trong 17 out cho kết quả `(4 + 2) × 3 / 17 = 1.059`. Cần cả hai số liệu. Nhập 0 nếu không có.

## Đọc các chỉ số ném bóng khác

K/9, BB/9 và H/9 lần lượt cho biết strikeout, walk và hit cho phép mỗi chín hiệp, bất kể thiết lập ERA. Bảy strikeout trong 17 out cho **11.12 K/9**. K/BB là strikeout chia cho walk, nên bảy strikeout và hai walk cho 3.50. Dấu gạch ngang nghĩa là thiếu số liệu hoặc số chia bằng 0.

Các tỷ lệ chỉ được làm tròn ở bước cuối. WHIP hiển thị ba chữ số thập phân, các chỉ số còn lại hiển thị hai chữ số, với giá trị nằm chính giữa được làm tròn lên (1.125 → 1.13). K/BB chỉ cần K và BB, kể cả khi IP để trống hoặc bằng 0.

Dùng [máy tính thống kê đánh bóng](/vi/tools/baseball-batting-stats-calculator/) cho số liệu của người đánh bóng hoặc [bảng điểm trực tuyến](/vi/tools/online-scoreboard/) để ghi điểm trong trận.
