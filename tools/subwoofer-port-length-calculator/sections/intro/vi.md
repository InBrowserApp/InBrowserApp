## Ống thông hơi loa sub nên dài bao nhiêu?

Với thùng **50 L** chỉnh ở **35 Hz** và một ống tròn có **đường kính trong 10 cm**, chiều dài ước tính là **31,15 cm (12,26 inch)**. Một đầu bằng mặt ván trước, đầu kia tự do trong thùng. Tính cả độ dày ván nếu lỗ trên ván là một phần của ống.

Nhập thể tích không khí thực, đường kính trong và số ống giống nhau. Kết quả là chiều dài **mỗi ống**. Để kiểm tra thùng có sẵn, chọn **Tần số cộng hưởng thùng** và nhập chiều dài đo được của một ống.

## Thể tích thực và tiết diện ống

Tính [thể tích thùng rỗng](../volume-calculator/) theo kích thước bên trong. Trừ phần chiếm chỗ của củ loa, thanh giằng và đoạn ống trong thùng, kể cả không khí trong đoạn ống đó. Nếu chiều dài mới làm thay đổi phần chiếm chỗ, cập nhật thể tích thực rồi tính lại.

Hai ống cùng đường kính cho tổng tiết diện gấp đôi. Để giữ nguyên thể tích thực và tần số cộng hưởng, cần ống dài hơn. Kiểm tra xem ống có vừa thùng và còn khoảng trống cho không khí lưu thông ở đầu trong hay không.

## Công thức và hiệu chỉnh đầu ống

Thùng loa thông hơi dùng công thức gần đúng theo mô hình Helmholtz `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` và `D` là chiều dài thực và đường kính trong (cm), `V` là thể tích thực (lít), `f` là tần số cộng hưởng thùng (Hz), `N` là số ống. Tổng tiết diện là `N × π × D² / 4`.

Không khí ngay ngoài miệng ống cũng dao động. Số hiệu chỉnh `k × D` tính đến phần chiều dài âm học tăng thêm. Dùng `k = 0.732` khi một đầu ngang mặt ván phẳng rộng và một đầu tự do, `0.614` khi cả hai tự do hoặc `0.850` khi cả hai ngang mặt ván. Mặt ván bao quanh miệng ống khác với miệng loe tròn.

Ước tính này bỏ qua khe thông hơi, miệng loe lớn, vách gần và tốc độ không khí. Đo lại tần số trước khi cố định ống. Khi đấu dây, dùng [công cụ tính trở kháng loa sub](../subwoofer-wiring-calculator/).
