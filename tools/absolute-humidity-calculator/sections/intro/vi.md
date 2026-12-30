## Trong không khí có bao nhiêu hơi nước?

Ở **20 °C (68 °F) và độ ẩm tương đối 50%**, mỗi mét khối không khí chứa khoảng **8,62 g** hơi nước. Ở 30 °C và cùng độ ẩm tương đối, lượng đó khoảng **15,14 g**. Chỉ tỷ lệ phần trăm không cho biết lượng ẩm hiện có.

Nhập nhiệt độ và độ ẩm tương đối đo cùng nơi, cùng lúc. Độ ẩm tuyệt đối là khối lượng hơi nước trên một thể tích không khí, tính bằng g/m³. Độ ẩm tương đối so sánh áp suất hơi thực tế với áp suất bão hòa ở nhiệt độ đó.

## Cách ước tính thay đổi cho một phòng

Với phòng hình hộp chữ nhật, nhân chiều dài với chiều rộng và chiều cao trần. Phòng 5 × 4 × 2,5 m có thể tích **50 m³**. Ở 20 °C và độ ẩm tương đối 50%, không khí chứa khoảng **431,20 g** hơi nước. Để đạt 30% ở cùng nhiệt độ, cần loại bỏ khoảng **172,48 g** khỏi không khí.

Công cụ dùng mật độ chưa làm tròn trước khi nhân với thể tích và giả định điều kiện đồng đều trong không gian kín. Trao đổi không khí, người trong phòng và độ ẩm tích trong đồ đạc hoặc tường ảnh hưởng đến phòng thực tế. Đây là mức thay đổi một lần, không phải công suất mỗi giờ của máy tạo ẩm hay hút ẩm. Dùng [máy tính số lần thay đổi không khí mỗi giờ](../air-changes-per-hour-calculator/) để kiểm tra thông gió.

## Công thức độ ẩm tuyệt đối

Với nhiệt độ T theo °C, phép gần đúng Magnus cho áp suất bão hòa trên nước lỏng theo pascal. Dưới điểm đóng băng, áp suất bão hòa trên băng khác đi.

- `es = 610.94 × exp(17.625 × T / (243.04 + T))`
- `e = es × RH / 100`, trong đó RH là độ ẩm tương đối tính theo phần trăm.
- `AH = 1000 × e / (461.5 × (T + 273.15))` theo g/m³, dùng định luật khí lý tưởng cho hơi nước.

Để tìm nhiệt độ có thể bắt đầu ngưng tụ, dùng [máy tính điểm sương](../dew-point-calculator/). Để tính gam hơi nước trên kilôgam không khí khô, dùng tỷ số độ ẩm trong [máy tính nhiệt độ bầu ướt](../wet-bulb-calculator/).
