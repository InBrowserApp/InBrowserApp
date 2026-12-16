## Cách áp dụng bộ lọc CSS cho ảnh

Điều chỉnh thanh trượt trên ảnh mẫu hoặc chọn ảnh PNG, JPEG hay WebP tĩnh từ thiết bị. Ảnh ở lại trong trình duyệt. Chuyển sang bản gốc để so sánh hiệu ứng, rồi sao chép khai báo vào quy tắc CSS cho ảnh. Tệp gốc không thay đổi.

Để ảnh thu nhỏ sản phẩm rực rỡ hơn, thử `filter: contrast(110%) saturate(125%);`. Để hiện ảnh đơn sắc cho đến khi rê chuột, áp dụng `filter: grayscale(100%);` cho ảnh và `filter: none;` khi rê chuột. Đảm bảo thông tin quan trọng vẫn hiển thị mà không cần rê chuột trên màn hình cảm ứng.

## Vì sao thứ tự bộ lọc quan trọng

Trình duyệt áp dụng các hàm từ trái sang phải. Ví dụ, `grayscale(100%) sepia(100%)` tạo sắc nâu ấm. Đảo thứ tự sẽ kết thúc bằng ảnh thang xám. Công cụ dùng thứ tự hiển thị trong các điều khiển và bỏ các thiết lập trung tính. Đặt lại trả về `filter: none;`.

Độ sáng, tương phản và bão hòa không thay đổi ở mức 100%. Giá trị cao hơn làm hiệu ứng mạnh hơn. Xoay sắc độ dịch màu theo một góc, còn làm mờ dùng pixel CSS. Mép mờ có thể vượt ra ngoài ảnh; bản xem trước cắt chúng tại khung.

## Bộ lọc CSS ảnh hưởng đến những gì?

Bộ lọc trên vùng chứa cũng ảnh hưởng đến văn bản và phần tử con. Áp dụng trực tiếp cho ảnh để chú thích vẫn sắc nét. Để làm mờ vùng phía sau bảng bán trong suốt, dùng `backdrop-filter` trên bảng. Hiệu ứng CSS có thể đảo ngược, vì vậy đừng dùng làm mờ để che thông tin riêng tư.

Để lưu các pixel đã chỉnh thành PNG, dùng [công cụ điều chỉnh độ sáng và tương phản ảnh](/vi/tools/image-brightness-contrast/). Để đổi đường viền hiển thị, thử [công cụ tạo CSS clip-path](/vi/tools/css-clip-path-generator/).
