## So sánh quyền trong hai tệp APK

Chọn bản dựng trước tại **APK cũ** và bản dựng sau tại **APK mới**. Công cụ đọc AndroidManifest.xml trong cả hai APK và hiển thị tên gói cùng phiên bản. Xem quyền được thêm, bị xóa, thay đổi trong khai báo hiện có và số quyền không đổi. Dùng **Đổi vị trí APK** để đảo chiều so sánh và **Sao chép khác biệt** để lưu bản tóm tắt dạng văn bản.

## Đọc thay đổi trong khai báo quyền Android

Báo cáo so sánh các quyền được yêu cầu bằng `<uses-permission>` và các biến thể dành riêng cho API. Một quyền như `android.permission.CAMERA` xuất hiện trong mục đã thêm nếu chỉ APK mới yêu cầu quyền đó. Quyền cũng có thể giữ nguyên tên nhưng thay đổi khai báo, chẳng hạn thay giới hạn `maxSdkVersion` hoặc đặt `usesPermissionFlags` thành `neverForLocation`. Khai báo theo SDK `<uses-permission-sdk-23>` áp dụng từ cấp API Android 23.

## Dùng kết quả so sánh để xem xét bản cập nhật Android

Dùng các APK của cùng ứng dụng để xem xét bản cập nhật phiên bản. Tên gói và phiên bản giúp xác nhận lựa chọn. Báo cáo cho thấy những gì tệp kê khai APK khai báo. Android quyết định quyền được cấp thực tế dựa trên phiên bản thiết bị, chính sách hệ thống và lựa chọn của người dùng. Các tệp được đọc trong trình duyệt mà không cài đặt ứng dụng nào.
