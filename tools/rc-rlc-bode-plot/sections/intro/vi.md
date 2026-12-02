## Vẽ đáp ứng tần số của bộ lọc RC hoặc RLC

Chọn bộ lọc thông thấp, thông cao hoặc thông dải rồi nhập giá trị linh kiện bằng các đơn vị quen thuộc như kΩ, nF hoặc mH. Hai đồ thị Bode dùng chung trục tần số theo thang lôgarit. Độ lợi tính bằng decibel cho biết bộ lọc thay đổi biên độ của tín hiệu sin đầu vào như thế nào. Pha tính bằng độ cho biết tín hiệu đầu ra lệch pha bao nhiêu so với đầu vào. Di chuyển vạch đánh dấu hoặc nhập tần số để đọc giá trị tại điểm đó. Đồ thị tập trung vào vùng quanh tần số cắt hoặc tần số cộng hưởng.

Sơ đồ mạch chỉ rõ điện áp đầu ra được lấy ở linh kiện nào. Với mạch RC, lấy điện áp ở hai đầu tụ điện cho đáp ứng thông thấp hoặc ở hai đầu điện trở cho đáp ứng thông cao. Với mạch RLC nối tiếp, lấy điện áp ở hai đầu tụ điện cho thông thấp, điện trở cho thông dải hoặc cuộn cảm cho thông cao.

## Tần số cắt, tần số cộng hưởng và băng thông

Bộ lọc RC có tần số cắt 1/(2πRC). Tại đó, biên độ đầu ra bằng 1/√2 biên độ điện áp trong dải thông, tương đương khoảng −3.01 dB. Ví dụ, điện trở 1 kΩ và tụ điện 100 nF cho tần số cắt khoảng 1.59 kHz. Pha tại tần số cắt là −45° với bộ lọc thông thấp và +45° với bộ lọc thông cao.

Trong mạch RLC nối tiếp, cảm kháng và dung kháng triệt tiêu nhau tại tần số 1/(2π√(LC)). Hệ số phẩm chất Q bằng √(L/C)/R. Q càng lớn thì dải thông càng hẹp, với băng thông −3 dB bằng R/(2πL). Đối với bộ lọc RLC thông thấp và thông cao, tần số hiển thị là tần số cộng hưởng nối tiếp. Độ lợi tại đó phụ thuộc vào Q, nên đỉnh biên độ hoặc điểm cắt có thể nằm ở tần số khác.

## Mô hình mạch dùng để vẽ đồ thị

Phép tính giả định các linh kiện lý tưởng, nguồn có trở kháng bằng không và đầu ra không mắc tải. Điện trở nguồn, tải nối vào đầu ra và tổn hao của linh kiện thực có thể làm thay đổi đáp ứng, nhất là gần tần số cộng hưởng. Dùng các đường cong để so sánh giá trị và dự đoán xu hướng trước khi đưa những yếu tố này vào mô hình hoặc đo trên mạch thử nghiệm.
