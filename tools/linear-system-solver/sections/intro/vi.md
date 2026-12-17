## Cách nhập hệ phương trình tuyến tính

Chọn 2 × 2 cho hệ hai phương trình với hai ẩn x, y hoặc 3 × 3 cho hệ ba phương trình với ba ẩn x, y, z. Chuyển các số hạng chứa ẩn sang vế trái và các hằng số sang vế phải. Nhập hệ số theo cùng thứ tự các ẩn ở mọi hàng. Chẳng hạn, với `x − 2y = 5`, hãy nhập lần lượt `1`, `-2` và `5`. Nếu một ẩn không xuất hiện trong phương trình, hãy nhập hệ số 0. Nhập phân số như `1/3` để tránh sai số do làm tròn.

Giả sử một quầy bán được 7 vé, giá vé trẻ em là 2 đô la, giá vé người lớn là 3 đô la và tổng số tiền thu được là 18 đô la. Gọi x là số vé trẻ em và y là số vé người lớn, ta có `x + y = 7` và `2x + 3y = 18`. Giải hệ cho kết quả 3 vé trẻ em và 4 vé người lớn. Thay vào hai phương trình để kiểm tra, ta được tổng số vé là `3 + 4 = 7` và tổng số tiền là `2 × 3 + 3 × 4 = 18`.

## Theo dõi các bước khử

Mỗi hàng của ma trận mở rộng tương ứng với một phương trình. Cột cuối cùng chứa các giá trị ở vế phải. Phép khử Gauss–Jordan sử dụng ba phép biến đổi hàng gồm đổi chỗ hai hàng, chia một hàng cho một số khác 0 hoặc cộng một bội của hàng này vào hàng khác. Mỗi phép biến đổi đều giữ nguyên tập nghiệm.

Trong ví dụ bán vé, `R2 ← R2 − 2 × R1` nghĩa là lấy hàng thứ hai trừ đi hai lần hàng thứ nhất. Ta được `y = 4`. Lấy 7 trừ đi giá trị này, ta được `x = 3`.

## Hệ có bao nhiêu nghiệm?

- **Nghiệm duy nhất** nghĩa là mỗi ẩn có một giá trị xác định.
- **Vô nghiệm** nghĩa là có một hàng dẫn đến mâu thuẫn, chẳng hạn như `0 = 3`.
- **Vô số nghiệm** nghĩa là có ít nhất một ẩn tự do và không có mâu thuẫn. Với hệ gồm `x + y = 7` và `2x + 2y = 14`, cho y bằng một số thực t bất kỳ thì `x = 7 − t`.
