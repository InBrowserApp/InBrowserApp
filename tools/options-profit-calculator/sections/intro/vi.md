## Cách tính lãi lỗ quyền chọn khi đáo hạn

Chọn quyền chọn mua hoặc quyền chọn bán và chọn mua hay bán để mở vị thế. Nhập giá thực hiện, phí quyền chọn mỗi cổ phiếu và giá cổ phiếu có thể xảy ra khi đáo hạn bằng cùng một loại tiền. Kiểm tra quy mô hợp đồng với công ty môi giới. Một quyền chọn cổ phiếu Mỹ tiêu chuẩn thường tương ứng 100 cổ phiếu. Chỉ dùng công cụ này khi số cổ phiếu giao nhận mỗi hợp đồng bằng cả hệ số nhân của giá thực hiện và hệ số nhân của phí quyền chọn. Công cụ không áp dụng cho hợp đồng đã điều chỉnh không còn theo quy cách chuẩn.

Ví dụ, mua một quyền chọn mua có giá thực hiện 100 và phí 4 mỗi cổ phiếu. Với 100 cổ phiếu mỗi hợp đồng, bạn trả **400**. Nếu giá cổ phiếu khi đáo hạn là 110, quyền chọn có giá trị 10 mỗi cổ phiếu. Sau khi trừ phí, bạn lãi **600**. Ở mức 102, quyền chọn vẫn có giá trị nhưng bạn lỗ **200**. Giá cổ phiếu hòa vốn là **104**.

## Công thức lãi lỗ quyền chọn mua và bán

Gọi `S` là giá cổ phiếu khi đáo hạn, `K` là giá thực hiện và `P` là phí quyền chọn mỗi cổ phiếu. Nhân kết quả mỗi cổ phiếu với số hợp đồng và số cổ phiếu mỗi hợp đồng.

- Lãi mỗi cổ phiếu của **vị thế mua quyền chọn mua** là `max(S − K, 0) − P`. Giá hòa vốn là `K + P`.
- Lãi mỗi cổ phiếu của **vị thế mua quyền chọn bán** là `max(K − S, 0) − P`. Giá hòa vốn là `K − P`. Nếu phí vượt giá thực hiện, không có giá cổ phiếu không âm nào giúp hòa vốn.
- **Vị thế bán** đảo dấu lãi lỗ của bên mua. Bên bán nhận phí và có nghĩa vụ giao hoặc mua cổ phiếu nếu được chỉ định thực hiện.

## Điều gì giới hạn mức lãi hoặc lỗ?

Bên mua có thể mất toàn bộ phí. Giá cổ phiếu có thể giảm về 0, do đó giới hạn lãi của bên mua và lỗ của bên bán quyền chọn bán. Giá cổ phiếu không có mức trần cố định, nên bên bán quyền chọn mua không có cổ phiếu bảo đảm đối mặt với khoản lỗ tiềm năng không giới hạn. Biểu đồ chỉ thể hiện một khoảng giá cổ phiếu hữu hạn.

Phép tính giả định một vị thế quyền chọn được giữ đến đáo hạn và không bao gồm chi phí tài trợ, chi phí giao dịch, thuế và cổ phiếu bù trừ. Trước đáo hạn, thời gian còn lại và biến động cũng ảnh hưởng đến giá quyền chọn. Với vị thế cổ phiếu riêng, dùng [Máy tính lợi nhuận cổ phiếu](../stock-profit-calculator/). Để biểu thị lợi nhuận so với số tiền đầu tư, dùng [Máy tính ROI](../roi-calculator/).
