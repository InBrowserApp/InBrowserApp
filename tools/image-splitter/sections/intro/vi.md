## Cách chia một ảnh thành nhiều ảnh nhỏ

Chọn ảnh tĩnh PNG, JPEG hoặc WebP, kéo thả tệp vào trang hoặc dán ảnh chụp màn hình. Bản xem trước cập nhật ngay khi bạn đổi số hàng và số cột. Bạn có thể chia tối đa 10 hàng và 10 cột.

- Với **ảnh toàn cảnh hoặc bài đăng dạng trượt**, chọn 1 hàng và 3 cột để chia ảnh 3.240 × 1.080 pixel thành 3 ảnh vuông có cạnh 1.080 pixel.
- Với **ảnh chụp màn hình dài**, chọn 2 hàng và 1 cột để tách nửa trên và nửa dưới.
- Để tạo **lưới 9 ảnh**, chọn 3 hàng và 3 cột.

Chọn một phần để xem kích thước chính xác theo pixel và tải về dưới dạng PNG. Tệp ZIP chứa tất cả các phần, đánh số từ trái sang phải trên từng hàng, bắt đầu từ hàng trên cùng. Số thứ tự và đường lưới trên bản xem trước không xuất hiện trong tệp.

## Nếu kích thước ảnh không chia hết cho số hàng hoặc số cột thì sao?

Công cụ giữ nguyên độ phân giải và cắt theo ranh giới giữa các pixel nên hai phần liền kề có thể chênh nhau 1 pixel. Ví dụ, khi chia ảnh rộng 1.000 pixel thành 3 cột, chiều rộng lần lượt là 333, 334 và 333 pixel. Không có pixel nào bị mất hoặc lặp lại ở đường cắt.

Để các phần có kích thước bằng nhau, trước tiên hãy dùng [Công cụ cắt ảnh](/tools/image-cropper/) và chọn chiều rộng chia hết cho số cột, chiều cao chia hết cho số hàng. Để tách hình đồ họa trong trò chơi có khoảng cách hoặc lề, hãy dùng [Ghép và tách sprite sheet](/tools/sprite-sheet-tool/).

## Chất lượng tệp và quyền riêng tư

Ảnh được xử lý ngay trong trình duyệt. Định dạng PNG giữ được độ trong suốt và tránh nén JPEG thêm lần nữa, nhưng tệp có thể lớn hơn ảnh JPEG gốc. Ảnh đầu vào có dung lượng tối đa 50 MiB và độ phân giải tối đa 40 megapixel. Phần ảnh quá lớn có thể vượt giới hạn kích thước canvas của trình duyệt. Để ghép nhiều ảnh thành một, hãy dùng [Công cụ ghép ảnh](/tools/image-combiner/).
