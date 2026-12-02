## Tính dòng điện, độ sụt áp và công suất trong mạch điện một chiều

Chọn **Nối tiếp**, **Song song** hoặc **Hỗn hợp**, rồi đặt điện áp nguồn và giá trị của `R1`, `R2`, `R3`. Chọn `Ω`, `kΩ` hoặc `MΩ` cho từng điện trở. Sơ đồ và kết quả đo cập nhật ngay khi bạn chỉnh sửa. Các giá trị được giữ nguyên khi bạn đổi cách mắc, nên bạn có thể so sánh kết quả khi mắc cùng các linh kiện theo những cách khác nhau.

Kết quả hiển thị điện trở tương đương nhìn từ nguồn, dòng điện tổng và tổng công suất tiêu tán trên các điện trở. Bảng cho biết độ sụt áp, dòng điện và công suất của từng điện trở. Mạch sử dụng nguồn điện áp một chiều lý tưởng và các điện trở có giá trị cố định.

## Thử mạch nối tiếp kết hợp song song

Ví dụ ban đầu mắc `R2 = 200 Ω` song song với `R3 = 300 Ω`, rồi mắc `R1 = 100 Ω` nối tiếp với cặp đó. Cặp điện trở song song có điện trở tương đương `120 Ω`, nên điện trở toàn mạch là `220 Ω`. Với nguồn `9 V`, dòng điện tổng khoảng `40.91 mA`. Độ sụt áp trên `R1` khoảng `4.09 V`, còn điện áp trên mỗi nhánh song song là `4.91 V`. Giữ nguyên các linh kiện và chuyển sang **Nối tiếp** để thấy điện trở toàn mạch tăng lên `600 Ω` và dòng điện giảm còn `15 mA`.

## Cách mắc ảnh hưởng thế nào đến kết quả?

- Khi **mắc nối tiếp**, các điện trở cộng lại và dòng điện qua mọi điện trở đều bằng nhau. Điện trở càng lớn thì độ sụt áp càng lớn.
- Khi **mắc song song**, điện áp hai đầu mỗi điện trở đều bằng nhau. Tổng dòng điện các nhánh bằng dòng điện tổng. Điện trở tương đương là nghịch đảo của tổng các nghịch đảo điện trở.
- Khi **mắc hỗn hợp**, hãy tính điện trở tương đương của cặp song song trước, rồi cộng với điện trở mắc nối tiếp.

Dùng định luật Ohm `V = I × R` để kiểm tra điện áp và dòng điện qua từng linh kiện. Tính công suất theo `P = V × I`. Khi điện áp nguồn âm, dòng điện và độ sụt áp đổi dấu so với chiều quy ước trên sơ đồ. Các điện trở vẫn tiêu tán công suất dương.
