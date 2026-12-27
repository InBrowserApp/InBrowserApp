## Dòng chảy tầng hay chảy rối?

Với ống tròn chảy đầy, nhập vận tốc trung bình trên tiết diện và đường kính trong. Nước ở 20 °C chảy với vận tốc 1 m/s qua ống đường kính 25 mm có số Reynolds khoảng 24.900, cho thấy dòng có thể chảy rối. Nếu biết thể tích mỗi phút, dùng [máy tính lưu lượng ống](../pipe-flow-rate-calculator/) để tìm vận tốc trước.

Với chất lưu Newton trong ống tròn thẳng, dòng thường chảy tầng dưới 2.300 và chảy rối trên 4.000. Máy tính tính cả hai đầu mút vào vùng chuyển tiếp. Độ nhám, điều kiện đầu vào và nhiễu động có thể làm thay đổi vùng này. Với hình dạng khác, chọn chiều dài đặc trưng phù hợp như dây cung cánh. Ngưỡng của ống không áp dụng.

## Công thức số Reynolds

Số Reynolds so sánh lực quán tính và lực nhớt và không có đơn vị. Nhân vận tốc `v` với chiều dài đặc trưng `L` rồi chia cho độ nhớt động học `ν`.

`Re = vL / ν = ρvL / μ`

Nếu dùng độ nhớt động lực `μ`, hãy nhập thêm khối lượng riêng `ρ`. Máy tính dùng `ν = μ / ρ`. Một centipoise (cP) bằng một milipascal giây. Một centistoke (cSt) bằng một milimét vuông trên giây.

## Nên dùng độ nhớt nào?

Giá trị mặc định dùng độ nhớt động học gần đúng ở 20 °C là 1,004 cSt cho nước và 15,1 cSt cho không khí ở một khí quyển. Với điều kiện khác, dùng tính chất tại nhiệt độ và áp suất vận hành thực tế. [Máy tính khối lượng riêng](../density-calculator/) hữu ích khi biết khối lượng và thể tích.
