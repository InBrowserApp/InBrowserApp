## Điện trở nào quyết định điện áp đầu ra của LM317?

LM317 duy trì điện áp khoảng 1,25 V giữa hai chân OUT và ADJ. Mắc R1 giữa OUT và ADJ, mắc R2 từ ADJ xuống mass. Dòng điện qua R1 bằng `1,25 / R1` ampe. Một dòng điện nhỏ từ chân ADJ cũng đi qua R2 nên R2 càng lớn thì phần điện áp tăng thêm do dòng này càng đáng kể.

- Để kiểm tra một cặp điện trở, dùng công thức `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- Để chọn R2 theo điện áp mục tiêu, dùng công thức `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

Trong công thức, dùng đơn vị ôm cho điện trở và ampe cho dòng điện. Máy tính nhận dòng điện theo microampe nên 50 µA tương ứng với 0,00005 A. Nếu cần điện áp 1,25 V thì R2 bằng 0 và chân ADJ nối trực tiếp xuống mass.

## Có thể đạt điện áp gần 5 V đến mức nào?

Với R1 bằng 240 Ω và dòng điện chân ADJ ở mức điển hình 50 µA, để đạt 5 V cần R2 khoảng 713,15 Ω. Giá trị chuẩn E24 gần nhất là 680 Ω, cho điện áp đầu ra 4,82567 V. Nếu hai giá trị cách đều trị số cần tìm, máy tính chọn điện trở nhỏ hơn. Để đạt điện áp sát mục tiêu hơn, hãy thử [máy tính tổ hợp điện trở](../resistor-combination-calculator/) rồi kiểm tra lại cặp R1 và R2 tại đây.

Khi R2 bằng 720 Ω, công thức rút gọn cho kết quả 5 V nếu bạn nhập 0 µA. Với 50 µA, cùng cặp điện trở đó cho điện áp 5,036 V. Đây là các giá trị danh định. Điện áp tham chiếu, dòng điện chân ADJ và dung sai điện trở đều ảnh hưởng đến điện áp đo được.

## Vì sao điện áp đo được có thể khác kết quả tính?

Theo [tài liệu kỹ thuật LM317 của TI](https://www.ti.com/lit/ds/symlink/lm317.pdf), khi chênh lệch điện áp giữa đầu vào và đầu ra là 40 V, dòng tải tối thiểu cần thiết có thể lên đến 10 mA. Với R1 bằng 240 Ω, dòng qua R1 chỉ khoảng 5,21 mA. Nếu các tải khác không tiêu thụ đủ dòng, điện áp đầu ra có thể cao hơn giá trị ước tính.

Để ổn áp, điện áp đầu vào có thể cần cao hơn đầu ra tới 3 V. Hãy kiểm tra giới hạn chênh lệch điện áp vào và ra, dòng tải và công suất của linh kiện đang dùng. Công suất tiêu tán thành nhiệt trên bộ ổn áp xấp xỉ tích của độ sụt áp và dòng tải. Dùng [máy tính nhiệt trở của bộ tản nhiệt](../heat-sink-calculator/) để ước tính nhiệt độ mối nối.
