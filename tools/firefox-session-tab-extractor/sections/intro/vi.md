## Cách tìm bản sao lưu phiên làm việc Firefox

Nếu mở Firefox mà không thấy các thẻ cũ, trước tiên hãy thử chọn “Lịch sử → Khôi phục phiên làm việc trước”. Nếu có bản sao lưu và muốn giữ các cửa sổ hiện tại, bạn có thể trích xuất những địa chỉ đã lưu thành dấu trang. Công cụ chỉ đọc tệp bạn chọn và không thay đổi hồ sơ Firefox.

Trên máy tính, nhập `about:support` vào thanh địa chỉ Firefox rồi mở thư mục hồ sơ. Trong `sessionstore-backups`, hãy tìm các tệp như `recovery.jsonlz4`, `recovery.baklz4` và `previous.jsonlz4`. Khi Firefox đã đóng, bạn cũng có thể thấy `sessionstore.jsonlz4` trong thư mục hồ sơ. Hãy sao chép các tệp này đến nơi an toàn trước khi khởi động lại Firefox vì phiên mới có thể ghi đè lên bản sao lưu.

## Có thể lấy lại URL của những thẻ nào?

Chọn một trong các tệp đã sao chép hoặc một tệp phiên Firefox dạng JSON chưa nén. Bản xem trước hiển thị tối đa 20 thẻ. Mỗi cửa sổ đã lưu có một thư mục được đánh số, chẳng hạn `Firefox 1`. Nếu bạn lần lượt truy cập A, B và C trong cùng một thẻ rồi quay lại B, kết quả chỉ có B. Nếu hai thẻ cùng hiển thị B, bạn sẽ có hai dấu trang.

Tệp xuất giữ các liên kết HTTP và HTTPS theo thứ tự thẻ, bỏ qua trang nội bộ của trình duyệt, tệp trên máy và URL có chứa thông tin đăng nhập. Các thẻ và cửa sổ đã đóng, cửa sổ riêng tư và phần lịch sử còn lại của từng thẻ đều bị loại trừ. Tệp HTML không thể khôi phục trạng thái đăng nhập, dữ liệu đã điền vào biểu mẫu hay nhóm thẻ.

## Mở các trang từ URL đã lấy lại

Tải `bookmarks.html` xuống. Trong Firefox, mở “Quản lý dấu trang → Nhập và sao lưu → Nhập dấu trang từ HTML”. Mỗi lần nhập sẽ thêm dấu trang nên nhập hai lần sẽ tạo các mục trùng lặp. Hãy giữ kín bản sao lưu và tệp HTML vì tiêu đề trang và URL có thể chứa thông tin cá nhân.

Tệp trong `bookmarkbackups` chứa dấu trang đã lưu và không có thông tin về các thẻ đang mở. Hãy dùng công cụ [chuyển dấu trang Firefox sang HTML](/vi/tools/firefox-bookmarks-to-html-converter/) cho tệp này. Để đưa các liên kết đã lấy lại vào bảng tính, hãy dùng công cụ [chuyển dấu trang sang CSV](/vi/tools/bookmarks-to-csv-converter/) với tệp HTML đã tải xuống.
