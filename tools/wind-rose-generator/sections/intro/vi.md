## Cách vẽ hoa gió từ bảng tính

Dán mỗi lần quan trắc trên một dòng, ghi hướng gió trước rồi đến tốc độ. Ví dụ, `270;4` nghĩa là gió thổi từ phía Tây với tốc độ 4 theo đơn vị đã chọn. Cả 0° và 360° đều chỉ gió từ phía Bắc. Nếu số liệu ghi hướng gió thổi tới, hãy cộng 180°. Nếu kết quả từ 360° trở lên, trừ đi 360°.

Chọn đơn vị có trong dữ liệu và nhập các ngưỡng theo cùng đơn vị đó. Đổi nhãn đơn vị không làm thay đổi giá trị số. Để tỷ lệ phần trăm phản ánh tỷ lệ thời gian, hãy dùng số liệu quan trắc cách đều nhau theo thời gian. Mỗi dòng có trọng số như nhau nên những giai đoạn được đo thường xuyên hơn sẽ ảnh hưởng nhiều hơn đến kết quả.

## Đọc hướng gió và các khoảng tốc độ như thế nào?

Mỗi cánh hoa cho biết gió thổi từ hướng nào. Cánh càng dài thì gió từ hướng đó càng thường xuyên xuất hiện. Các đoạn màu trên cánh biểu thị các khoảng tốc độ, trong đó khoảng thấp nhất nằm gần tâm nhất. Dựa vào khoảng cách giữa các vòng tròn để đọc tỷ lệ phần trăm.

Khi chia thành 8 hướng, hướng Bắc bao gồm từ 337,5° đến 360° và từ 0° đến dưới 22,5°. Đúng 22,5° thuộc hướng Đông Bắc. Khi chia thành 16 hướng, mỗi hướng rộng 22,5° và ranh giới đầu tiên theo chiều kim đồng hồ từ hướng Bắc nằm ở 11,25°.

## Lặng gió ảnh hưởng thế nào đến tần suất?

Trong ví dụ, tốc độ dưới 1 m/s được tính là lặng gió. Khoảng thứ nhất bắt đầu từ 1 m/s, khoảng thứ hai từ 3 m/s và khoảng thứ ba từ 6 m/s. Bạn có thể điều chỉnh các ngưỡng này. Tốc độ đúng bằng ngưỡng thuộc khoảng bắt đầu từ ngưỡng đó. Nếu ngưỡng lặng gió là 0 thì chỉ tốc độ bằng 0 mới được tính là lặng gió. Nhập `;0` khi tốc độ bằng 0 và không có hướng gió.

Khi chia thành 8 hướng, có 5 trong 20 lần quan trắc ghi nhận gió từ phía Tây nên cánh phía Tây đạt 25%. Hai lần lặng gió chiếm 10%. Tổng tần suất của các cánh là 90% còn lại. Tải CSV để kiểm tra số lần quan trắc trong từng khoảng tốc độ và tần suất của mỗi hướng gió.
