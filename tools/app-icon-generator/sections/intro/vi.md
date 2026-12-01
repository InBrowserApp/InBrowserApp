## Tạo biểu tượng ứng dụng từ một ảnh

Mở ảnh tĩnh định dạng PNG, JPG hoặc WebP. Ảnh vuông khoảng 1024 × 1024 pixel giúp biểu tượng iOS rõ chi tiết hơn. Ảnh PNG có khoảng trống trong suốt quanh hình chính giúp bạn dễ tùy chỉnh nền. Chọn màu nền và chỉnh kích thước hình chính trong khi so sánh bản xem trước iOS và Android. Công cụ đặt toàn bộ ảnh ở giữa và giữ nguyên tỷ lệ. Các hình bo góc trong bản xem trước mô phỏng cách từng nền tảng áp dụng mặt nạ cho biểu tượng.

## Thêm biểu tượng iOS vào Xcode

Tệp ZIP chứa thư mục `ios/AppIcon.appiconset` với ảnh PNG 1024 × 1024 pixel đã tô nền và tệp `Contents.json`. Chép thư mục vào `Assets.xcassets` của target rồi chọn AppIcon làm bộ biểu tượng ứng dụng. Xcode tạo các kích thước phù hợp với từng thiết bị từ một ảnh này. Tệp tải xuống cung cấp biểu tượng mặc định cho danh mục tài nguyên. Để tạo biểu tượng Liquid Glass nhiều lớp riêng, hãy dùng Icon Composer. [Hướng dẫn của Apple về danh mục tài nguyên Xcode](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Thêm biểu tượng trình khởi chạy vào Android Studio

Trước khi chép, hãy xóa các tệp biểu tượng trình khởi chạy cũ trùng tên với tệp mới trong các thư mục tương ứng, kể cả khi phần mở rộng khác nhau, chẳng hạn WebP. Chép nội dung của `android/res` vào thư mục `src/main/res` trong mô-đun ứng dụng. Tệp ZIP cung cấp tài nguyên ở năm mức mật độ điểm ảnh, biểu tượng trình khởi chạy dạng vuông và tròn cho thiết bị đời cũ, cùng tài nguyên lớp trước và lớp nền riêng cho biểu tượng thích ứng trên Android 8 trở lên. Công cụ đặt hình chính vừa trong vùng an toàn ở giữa để hình vẫn hiển thị khi trình khởi chạy dùng các dạng mặt nạ khác nhau. Các vùng trong suốt của ảnh nguồn để lộ màu nền đã chọn qua lớp trước của biểu tượng thích ứng. Trong manifest của ứng dụng, dùng `@mipmap/ic_launcher` và dùng thêm `@mipmap/ic_launcher_round` nếu dự án có thiết lập biểu tượng tròn. [Hướng dẫn về biểu tượng thích ứng của Android](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Tải biểu tượng trang ứng dụng lên Google Play

Dùng `google-play/icon-512.png` cho trang ứng dụng trên Play Console. Đây là ảnh PNG vuông 512 × 512 pixel có màu nền bạn đã chọn. Google Play tự bo góc biểu tượng. Trình duyệt tạo và tải xuống tệp ZIP trên thiết bị của bạn. [Thông số biểu tượng Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
