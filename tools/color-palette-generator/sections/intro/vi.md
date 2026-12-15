## Cách tạo bảng màu từ một màu

Nhập màu thương hiệu như **#3366CC**, dùng công cụ chọn màu hoặc bắt đầu bằng màu ngẫu nhiên. Mã HEX ba chữ số cũng được hỗ trợ: `#36C` mở rộng thành `#3366CC`. Chuyển kiểu phối để so sánh các tổ hợp mà vẫn giữ màu ban đầu.

Chọn ô màu để sao chép mã HEX. Sao chép toàn bộ danh sách cho bản mô tả thiết kế hoặc dùng biến CSS trong biểu định kiểu. Các biến theo thứ tự hiển thị, bắt đầu từ `--color-1`. Nếu bắt đầu từ ảnh, hãy dùng [công cụ trích xuất bảng màu ảnh](/vi/tools/image-palette-extractor/) để tìm các màu chủ đạo.

## Nên chọn kiểu phối màu nào?

- **Màu tương đồng** nằm cạnh nhau. Bảng màu này thêm các sắc độ cách màu cơ sở 30° và 60° về mỗi phía. Hãy thử cho chuyển sắc hoặc hình minh họa hài hòa.
- **Màu bổ túc** cách nhau 180°. Trên vòng màu HSL, màu đối diện xanh `#3366CC` là cam `#CC9933`.
- **Bổ túc xen kẽ** dùng hai màu kề màu đối diện, cách màu cơ sở 150° và 210°.
- **Bộ ba** có các sắc độ cách nhau 120°. Bảng **hình vuông** dùng bốn sắc độ cách nhau 90°. Cả hai cho nhiều màu nhấn khác biệt.
- **Đơn sắc** giữ nguyên sắc độ và độ bão hòa, thay đổi độ sáng. Hãy thử cho khung, đường viền và nền.

## Vì sao một số bảng có ít màu hơn?

Việc xoay sắc độ giữ nguyên độ bão hòa và độ sáng HSL. Màu xám không có độ bão hòa nên xoay sắc độ vẫn cho cùng màu xám. Màu rất tối, nhạt hoặc trầm cũng có thể được làm tròn thành cùng giá trị RGB. Mỗi mã HEX khác nhau chỉ xuất hiện một lần.

Các màu hợp nhau vẫn có thể khó đọc khi đặt cạnh nhau. Độ sáng HSL không đo độ sáng cảm nhận. Trước khi xuất bản, hãy kiểm tra cặp chữ và nền thực tế bằng [công cụ kiểm tra độ tương phản màu](/vi/tools/color-contrast-checker/).
