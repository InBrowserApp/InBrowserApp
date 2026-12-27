## Cách tính điện dung tương đương

Nhập giá trị ghi trên từng tụ điện và chọn đơn vị. Thêm một dòng cho mỗi linh kiện bổ sung. Cả hai kết quả cập nhật cùng lúc để bạn so sánh hai cách mắc cùng các linh kiện. Nếu tụ gốm có mã `104`, [máy tính mã tụ điện](../capacitor-code-calculator/) sẽ giải mã thành 100 nF.

Ví dụ, 100 nF bằng 0,1 µF vì 1 µF bằng 1000 nF. Mắc hai tụ này nối tiếp được **50 nF**, hoặc song song được **200 nF**. Điều này hữu ích khi chọn linh kiện cho [mạch định thời RC](../rc-time-constant-calculator/).

## Dùng công thức nào?

Khi tính bằng tay, hãy dùng cùng một đơn vị cho mọi giá trị.

- **Nối tiếp** tạo thành một đường duy nhất không có nhánh giữa các tụ. Cộng nghịch đảo các điện dung rồi lấy nghịch đảo của tổng. Với hai tụ, `C = C1 × C2 / (C1 + C2)`. Kết quả nhỏ hơn điện dung nhỏ nhất.
- **Song song** nối mỗi tụ vào cùng hai nút. Các điện dung được cộng trực tiếp, nên `C = C1 + C2 + …`. Kết quả lớn hơn điện dung lớn nhất.

Với mạch hỗn hợp, thay một nhóm hoàn toàn nối tiếp hoặc song song bằng điện dung tương đương của nhóm đó. Sau đó lặp lại với các nhóm còn lại.

## Có thể cộng điện áp định mức không?

Máy tính này dùng điện dung lý tưởng và không xác định điện áp hoạt động an toàn. Khi mắc song song, mỗi linh kiện chịu toàn bộ điện áp đặt vào. Khi mắc nối tiếp, điện áp có thể phân bố không đều do điện dung và dòng rò khác nhau. Hãy kiểm tra bảng thông số linh kiện trước khi lắp mạch.
