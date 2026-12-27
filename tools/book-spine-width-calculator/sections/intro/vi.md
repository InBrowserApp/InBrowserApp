## Gáy sách bìa mềm nên rộng bao nhiêu?

Dùng số **trang ruột sách** cuối cùng, gồm trang trắng và không gồm bìa. Đếm cả hai mặt mỗi tờ; nếu nhà in thêm trang trắng để đủ số chẵn thì tính cả trang đó. Nhập chiều rộng và chiều cao thành phẩm của một trang cùng bleed ở mỗi cạnh ngoài.

Sách **200 trang** in mực đen trên giấy trắng KDP có gáy 200 × 0,002252 in = **0,4504 in**. Với kích thước thành phẩm 6 × 9 in và bleed 0,125 in, bìa đầy đủ là **12,7004 × 9,25 in**.

## Chọn thiết lập giấy nào?

[Hướng dẫn bìa mềm KDP](https://kdp.amazon.com/en_US/help/topic/G201953020) đưa ra hệ số độ dày mỗi trang tính bằng inch:

- Giấy trắng, mực đen hoặc màu tiêu chuẩn: **0,002252 in**.
- Giấy kem, mực đen: **0,0025 in**.
- In màu cao cấp: **0,002347 in**.

Với nhà in khác, chia số trang cho **số trang trên inch** để được độ rộng gáy theo inch. Nếu biết độ dày một tờ bằng micromet, nhân với nửa số trang rồi chia 1.000 để được milimet. Ví dụ 200 trang trên giấy 100 µm tạo ruột sách dày 10 mm. Chỉ số GSM của [định lượng giấy](/vi/tools/paper-weight-calculator/) không tự quyết định độ dày.

## Thiết lập thiết kế bìa

Chiều rộng toàn bộ bằng hai lần chiều rộng thành phẩm cộng gáy và bleed hai bên. Chiều cao bằng chiều cao thành phẩm cộng bleed hai cạnh. Đo hai mép gáy từ mép trái bản thiết kế có bleed; trong ví dụ là **6,125 in** và **6,5754 in**.

Nhập SVG ở kích thước gốc trên một lớp riêng. Hướng dẫn đánh dấu đường cắt và gáy, không gồm vùng an toàn hay vị trí mã vạch. Kéo nền ra hết bleed và ẩn hướng dẫn trước khi xuất. Kiểm tra PDF cuối bằng [công cụ kiểm tra bleed PDF](/vi/tools/pdf-bleed-checker/).

Ước tính dành cho sách bìa mềm đóng keo. Cách đóng, keo và độ nén giấy có thể làm thay đổi gáy thành phẩm. Xác nhận kích thước, giới hạn trang và bleed với nhà in. Sách bìa cứng và áo bìa cần mẫu khác.
