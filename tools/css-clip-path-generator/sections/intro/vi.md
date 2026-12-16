## Cách tạo đường cắt CSS

Chọn hình ban đầu và kéo các điểm được đánh số. Chọn một điểm để điều chỉnh tọa độ X và Y bằng thanh trượt, hoặc chọn điểm rồi nhấn phím mũi tên để di chuyển một điểm phần trăm. Chọn lại cùng hình ban đầu để đặt lại.

**Thêm điểm** chèn điểm mới ở giữa điểm hiện tại và điểm tiếp theo, kể cả cạnh khép từ điểm cuối về điểm đầu. Di chuyển điểm để tạo rãnh hoặc góc mới. **Xóa điểm** xóa điểm đã chọn cho đến khi còn ba điểm. Dùng bộ chọn điểm để chọn các điểm chồng lên nhau.

## Tọa độ đa giác hoạt động thế nào

Sao chép khai báo vào quy tắc CSS cho ảnh, biểu ngữ hoặc phần tử khác. Ví dụ, tam giác này có đỉnh ở giữa cạnh trên và đáy nằm dọc cạnh dưới:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Mỗi cặp tọa độ cho khoảng cách ngang từ trái và khoảng cách dọc từ trên. Trình duyệt nối các điểm theo thứ tự và khép đa giác. Nếu các cạnh cắt nhau, hãy đưa các điểm về thứ tự đường viền. Phần trăm thay đổi theo chiều rộng và chiều cao của phần tử, vì vậy bản xem trước hình vuông sẽ bị kéo giãn trên biểu ngữ rộng.

Việc cắt ẩn vùng bên ngoài đa giác, kể cả văn bản ở đó. Hộp chữ nhật ban đầu vẫn chiếm chỗ trong bố cục. Để bo góc, thử [công cụ tạo góc bo CSS](/vi/tools/css-border-radius-generator/). Để tô hình bằng chuyển màu, dùng [công cụ tạo chuyển màu CSS](/vi/tools/css-gradient-generator/).
