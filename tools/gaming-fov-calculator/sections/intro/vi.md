## Chuyển đổi FOV ngang và dọc

Góc nhìn (FOV) cho biết bạn thấy được bao nhiêu không gian trong game. FOV ngang tính từ mép trái đến mép phải, còn FOV dọc tính từ mép trên đến mép dưới. Chọn loại góc mà game hiển thị, nhập số đo theo độ và đặt tỷ lệ khung hình của cửa sổ game. Dùng góc còn lại để giữ cùng khung nhìn trong game dùng trục khác.

Với tỷ lệ 16:9, góc ngang 90° tương ứng với góc dọc khoảng 58,72°. Ở độ phân giải 3440 × 1440, cùng góc ngang 90° cho góc dọc khoảng 45,43°. Hãy nhập chiều rộng và chiều cao thực tế vì tên gọi 21:9 chỉ gần đúng với độ phân giải này.

## Thiết lập màn hình phẳng cho game mô phỏng đua xe

Chọn cách tính theo màn hình và nhập đường chéo phần hiển thị theo inch. Ngồi ở tư thế lái xe thường ngày rồi đo khoảng cách từ mắt đến tâm màn hình. Màn hình 27 inch tỷ lệ 16:9 đặt cách mắt 60 cm tạo góc ngang khoảng 52,96° và góc dọc 31,30°. Ngồi gần hơn sẽ làm cả hai góc tăng lên. Kiểm tra kích thước bằng công cụ [Tính kích thước màn hình và PPI](../screen-size-ppi-calculator/).

Kết quả giả định bạn nhìn thẳng vào giữa một màn hình phẳng. Màn hình cong, màn hình phụ đặt nghiêng và game dùng tỷ lệ tham chiếu cố định hoặc thanh trượt không ghi số độ cần thiết lập riêng. FOV thay đổi vùng nhìn thấy. Để chỉnh chuột, hãy dùng [Công cụ tính eDPI](../edpi-calculator/).

## Cách tính góc nhìn

Với phép chiếu phối cảnh và điểm ảnh vuông, tỷ số giữa hai giá trị tang của nửa góc ngang và nửa góc dọc bằng tỷ lệ khung hình. Gọi góc ngang là H và góc dọc là V, ta có `tan(H / 2) = tan(V / 2) × width / height`. Chia nửa chiều rộng màn hình cho khoảng cách từ mắt đến màn hình, lấy arctan của kết quả rồi nhân đôi để được H. Thay chiều rộng bằng chiều cao để tính V.
