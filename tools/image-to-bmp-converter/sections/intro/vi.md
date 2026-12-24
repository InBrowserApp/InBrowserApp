## Chuyển PNG, JPG hoặc WebP sang BMP

Chọn ảnh tĩnh, kéo thả vào trang hoặc dán từ bảng nhớ tạm. Chọn độ sâu màu và xem trước BMP trước khi tải. Việc chuyển đổi chạy trên máy và giữ nguyên kích thước ảnh. Điểm ảnh trong suốt chuyển thành trắng, còn cạnh bán trong suốt được hòa với màu trắng.

## Nên dùng độ sâu màu BMP nào?

- **Màu 24 bit** lưu đỏ, lục và lam với 8 bit mỗi kênh. Phù hợp với ảnh chụp hoặc phần mềm cần bitmap RGB không nén.
- **Thang xám 8 bit** dùng bảng màu 256 mức xám. Phù hợp với ảnh quét và thiết bị yêu cầu thang xám. Ứng dụng cần bảng màu 8 bit có thể cần tệp khác.
- **Đen trắng 1 bit** dùng hai màu. Hãy thử cho hình nét, logo hoặc màn hình đơn sắc. Điểm ảnh tối hơn ngưỡng chuyển thành đen. Tăng ngưỡng để hiện lại nét mờ hoặc giảm để loại bỏ đốm sáng.

## Kích thước tệp và khả năng tương thích

Công cụ tạo Windows BMP không nén với đầu thông tin 40 byte. Các hàng được lưu từ dưới lên và đệm thành bội số của bốn byte. Ảnh 800 × 600 cần khoảng 1.44 MB ở màu 24 bit và 60 KB ở chế độ 1 bit. Chuyển JPEG không thể khôi phục chi tiết đã mất do nén.

Kiểm tra kích thước và độ sâu bit mà thiết bị yêu cầu. Nếu cần, hãy dùng [công cụ đổi kích thước ảnh](/vi/tools/image-resizer/) trước. Để giữ độ trong suốt, dùng [công cụ chuyển sang PNG](/vi/tools/image-to-png-converter/).
