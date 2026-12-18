## Tạo bảng chân trị từ công thức

Nhập một biểu thức với biến là một chữ cái từ A đến Z. Chữ hoa và chữ thường là cùng một biến. Công cụ liệt kê mọi tổ hợp với các cột theo thứ tự chữ cái: `0` là sai, `1` là đúng. Với n biến khác nhau có 2ⁿ dòng, nên ba biến có tám dòng.

Ví dụ, `P → Q` chỉ sai khi P đúng và Q sai. Tải ví dụ `(P → Q) ↔ (¬P ∨ Q)`: hai vế khớp ở mọi dòng nên kết quả luôn đúng. Hiện các cột trung gian để so sánh. Sao chép các cột hiển thị dưới dạng văn bản phân cách bằng tab để dán vào bảng tính.

## Toán tử logic và thứ tự tính

Dùng nút ký hiệu hoặc nhập các cách viết sau, được liệt kê theo độ ưu tiên từ cao xuống thấp.

- **Phủ định** — `¬`, `!`, `~` hoặc `NOT` đảo giá trị chân trị.
- **Hội** — `∧`, `&`, `&&` hoặc `AND` đúng khi cả hai đầu vào đúng.
- **Tuyển loại trừ** — `⊕`, `^` hoặc `XOR` đúng khi hai đầu vào khác nhau.
- **Tuyển** — `∨`, `|`, `||` hoặc `OR` đúng khi ít nhất một đầu vào đúng.
- **Kéo theo** — `→`, `->` hoặc `=>` chỉ sai khi tiền đề đúng và kết luận sai.
- **Tương đương** — `↔`, `<->`, `<=>` hoặc `IFF` đúng khi hai giá trị giống nhau.

Dấu ngoặc được ưu tiên. Phép kéo theo kết hợp từ bên phải, nên `P → Q → R` nghĩa là `P → (Q → R)`. Dùng dấu cách tách toán tử bằng chữ khỏi biến: viết `A AND B` thay vì `AB`.

## Cách đọc kết quả

**Hằng đúng** như `P ∨ ¬P` luôn đúng; **mâu thuẫn** như `P ∧ ¬P` luôn sai. Biểu thức **ngẫu nhiên** như `P ⊕ Q` có cả dòng đúng và dòng sai.

Nếu đã có giá trị đầu ra và muốn biểu thức đơn giản hơn, hãy dùng [công cụ giải bản đồ Karnaugh](/vi/tools/karnaugh-map-solver/). Để thử mạch với cổng và công tắc, hãy dùng [trình mô phỏng mạch logic](/vi/tools/logic-circuit-simulator/).
