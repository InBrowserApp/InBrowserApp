## Tạo điện trở 250 Ω bằng điện trở tiêu chuẩn

Giả sử mạch cần 250 Ω và bạn có bộ điện trở E24. Nhập `250`, chọn Ω và E24. Điện trở đơn gần nhất là **240 Ω**, thấp hơn mục tiêu 4%. Hai điện trở tiêu chuẩn có thể tạo ra 250 Ω khi mắc nối tiếp hoặc song song.

- **Nối tiếp** — Nối 120 Ω và 130 Ω đầu này với đầu kia. Tổng điện trở là 250 Ω.
- **Song song** — Nối 300 Ω và 1.5 kΩ vào cùng hai điểm. Nhân hai giá trị điện trở rồi chia cho tổng của chúng. Tính bằng ôm: `300 × 1500 ÷ (300 + 1500) = 250`.

Máy tính tìm kết quả có độ chênh lệch tuyệt đối nhỏ nhất cho mỗi cách mắc. Bạn có thể dùng hai điện trở cùng giá trị. Nếu nhiều cặp có kết quả bằng nhau, máy ưu tiên cặp có hai giá trị gần nhau hơn. Để kiểm tra dòng điện và sụt áp, hãy thử [phòng thí nghiệm mạch DC](/vi/tools/dc-circuit-lab/).

## Nên chọn dãy điện trở nào?

Chọn dãy phù hợp với linh kiện bạn có. E6, E12, E24 và E96 lần lượt có 6, 12, 24 và 96 giá trị tiêu chuẩn trong mỗi khoảng tăng gấp mười lần. Ví dụ, E12 gồm 4.7 Ω, 47 Ω và 470 Ω. Phép tìm kiếm dùng các giá trị danh định tiêu chuẩn từ 1 Ω đến 10 MΩ. Để nhận biết linh kiện, hãy xem [vạch màu điện trở](/vi/tools/resistor-color-code-calculator/) hoặc [mã điện trở SMD](/vi/tools/smd-resistor-code-calculator/).

## Sai số phần trăm có ý nghĩa gì?

Lấy điện trở tương đương trừ giá trị mục tiêu, chia cho giá trị mục tiêu rồi nhân với 100. Sai số âm nghĩa là kết quả thấp hơn mục tiêu; sai số dương nghĩa là cao hơn.

Sai số 0% nghĩa là các giá trị danh định khớp chính xác. Điện trở thực tế thay đổi theo dung sai sản xuất và nhiệt độ. Trước khi chọn linh kiện, hãy kiểm tra dung sai cần thiết và công suất tiêu tán trên từng điện trở.
