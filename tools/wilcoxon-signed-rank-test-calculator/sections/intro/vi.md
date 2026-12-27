## Khi nào dùng kiểm định dấu hạng Wilcoxon

So sánh hai phép đo trên cùng người hoặc đối tượng, chẳng hạn điểm trước và sau đào tạo. Dán hai cột không có tiêu đề và đặt mỗi cặp trên cùng một dòng. Chỉ sắp xếp một cột sẽ làm mất tương ứng. Với hai nhóm độc lập, hãy dùng [kiểm định Mann–Whitney U](../mann-whitney-u-test-calculator/), còn gọi là kiểm định tổng hạng Wilcoxon.

Kiểm định dấu hạng dùng dấu và độ lớn tương đối của các thay đổi. Kiểm định giả định các cặp độc lập và phân phối của hiệu đối xứng. Theo giả thuyết không, phân phối đó có tâm tại không. Để ước lượng **mức thay đổi trung bình** và khoảng tin cậy, hãy cân nhắc [kiểm định t ghép cặp](../paired-t-test-calculator/).

## Cách đọc tổng hạng

Trong ví dụ, lấy điểm thứ hai trừ điểm thứ nhất được 4, 2, −1, 5, 3, 1, 2 và 0. Bỏ số không và xếp hạng bảy trị tuyệt đối của hiệu từ nhỏ đến lớn. Hai thay đổi có độ lớn 1 cùng chiếm hạng 1 và 2 nên mỗi thay đổi nhận hạng trung bình 1,5.

Thay đổi âm đóng góp 1,5 vào W−. Tổng hạng dương là W+ = 26,5. Tổng hạng nhỏ hơn là W = 1,5 và giá trị p hai phía chính xác là 0,046875. Đổi chỗ hai cột sẽ đổi W+ và W−, còn W và giá trị p không đổi.

## Vì sao giá trị p có thể khác nhau giữa các máy tính

Với tối đa 50 hiệu khác không, máy tính giữ các hạng đồng hạng và đếm mọi cách gán dấu có cùng xác suất theo giả thuyết không. Trong ví dụ, 6 trong 128 cách gán cho tổng hạng nhỏ hơn không vượt quá 1,5. Khi có rất ít cặp, giá trị p vẫn có thể lớn ngay cả khi mọi thay đổi cùng hướng.

Với mẫu lớn hơn, máy tính dùng xấp xỉ chuẩn, điều chỉnh phương sai cho các hạng đồng hạng và hiệu chỉnh liên tục 0,5 về phía trung bình. Phần mềm khác có thể giữ các hiệu bằng không khi xếp hạng hoặc bỏ hiệu chỉnh. Giá trị p nhỏ là bằng chứng chống lại giả thuyết không; nó không đo độ lớn hay tầm quan trọng thực tế của thay đổi.
