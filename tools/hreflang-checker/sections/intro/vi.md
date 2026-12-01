## Kiểm tra HTML hoặc sơ đồ trang web XML

Dán phần head HTML của trang hoặc mở tệp HTML trên máy để kiểm tra các liên kết thay thế. Nhập URL trang đã xuất bản khi HTML không có URL canonical tuyệt đối. Chọn **Sơ đồ trang web XML** để kiểm tra chú thích `xhtml:link` trong sơ đồ trang web. Công cụ dùng nguồn bạn cung cấp ngay trong trình duyệt.

## Đọc mã ngôn ngữ và URL thay thế

Dùng mã ngôn ngữ được hỗ trợ như `en`, có thể kèm hệ chữ viết hoặc khu vực như `zh-Hans` hoặc `en-GB`. Dùng `x-default` cho trang dự phòng không bắt buộc. Mỗi liên kết thay thế cần một URL tuyệt đối. Mã ngôn ngữ trùng lặp trên một trang có thể làm cho trang thay thế dự kiến không rõ ràng.

## Xác minh liên kết tự tham chiếu và liên kết trả về

Trang có hreflang nên chứa liên kết đến chính nó. Khi sơ đồ trang web có trang thay thế, công cụ có thể xem trang đó có liên kết trở lại trang nguồn hay không. **Chưa kiểm tra liên kết trả về** nghĩa là không đủ mã nguồn trang để xác minh liên kết đó. Hãy cung cấp sơ đồ trang web chứa cả hai trang để so sánh trong một lần kiểm tra.

## Xem lại kết quả trước khi xuất bản

Bắt đầu với các trang có vấn đề. Sửa mã nguồn HTML hoặc sơ đồ trang web, rồi kiểm tra lại mã đánh dấu đã cập nhật. Xác minh mỗi liên kết thay thế trỏ đến phiên bản ngôn ngữ đã xuất bản như dự định. [Hướng dẫn về phiên bản theo ngôn ngữ và khu vực của Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
