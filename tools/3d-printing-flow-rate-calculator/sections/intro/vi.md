## Mỗi giây máy in đùn ra bao nhiêu nhựa?

Dùng chiều rộng đường in trong phần mềm cắt lớp. Giá trị này có thể khác đường kính đầu phun. Nhập chiều cao lớp và tốc độ in một đường theo mm/s. Bỏ qua các chuyển động không đùn nhựa. Lưu lượng thể tích tính bằng mm³/s cho biết thể tích nhựa nóng chảy được đùn ra mỗi giây. Khi hệ số đùn là 100%, phần mềm dùng thể tích danh định. Thay đổi tỷ lệ này sẽ thay đổi lượng nhựa đùn ra.

Với tiết diện hình chữ nhật, lấy chiều rộng nhân chiều cao để tính diện tích rồi nhân với tốc độ để tính lưu lượng. Nếu đường in rộng 0,45 mm, lớp cao 0,2 mm và tốc độ là 100 mm/s thì diện tích là 0,09 mm² và lưu lượng cần thiết là 9 mm³/s.

## Tìm tốc độ phù hợp với hotend

Lấy giới hạn lưu lượng đã đo chia cho diện tích tiết diện. Với cùng kích thước, giới hạn 12 mm³/s cho tốc độ khoảng 133,33 mm/s. Trong mô hình chữ nhật, nếu chỉ tăng gấp đôi chiều cao lớp thì tốc độ giảm một nửa. Hãy tính riêng cho đường in phần ruột rộng hơn và lớp đầu tiên dày hơn.

Giới hạn trên chỉ là ví dụ. Hãy thử với đầu phun, sợi in và nhiệt độ thực tế, đồng thời chừa khoảng dự phòng để nhựa ra đều. Gia tốc, làm mát và các đoạn đường ngắn có thể làm tốc độ thực tế thấp hơn. Kiểm tra đường in sau khi cắt lớp bằng [Trình xem G-code](../gcode-viewer/) hoặc kiểm tra cuộn nhựa bằng [Công cụ tính lượng sợi in 3D còn lại](../remaining-filament-calculator/).

## Khi nào nên chọn hai đầu bo tròn?

Một số phần mềm cắt lớp mô phỏng tiết diện đường in bị ép lên lớp trước bằng hình chữ nhật có một nửa hình tròn ở mỗi đầu. Với chiều rộng w và chiều cao h, diện tích là `(w − h) × h + π × h² / 4`. Ví dụ trên cho lưu lượng khoảng 8,14 mm³/s. Chọn mô hình phù hợp với phần mềm của bạn. Sợi nhựa bắc cầu qua khoảng trống có tiết diện khác.
