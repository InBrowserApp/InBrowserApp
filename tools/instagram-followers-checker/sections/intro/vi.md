## Cách xem ai không theo dõi lại bạn trên Instagram

Mở **Trung tâm tài khoản** trong Instagram. Trong **Thông tin và quyền của bạn**, chọn **Xuất thông tin của bạn**, tạo bản xuất cho trang cá nhân Instagram và chọn xuất sang thiết bị. Chọn **Người theo dõi và đang theo dõi**, đặt khoảng ngày thành **Toàn bộ thời gian** và chọn **JSON**. Khoảng ngày ngắn hơn có thể bỏ sót các lượt theo dõi cũ. Tên menu có thể khác nhau.

Khi bản tải xuống đã sẵn sàng, hãy mở tệp ZIP tại đây. Bạn cũng có thể giải nén rồi chọn `following.json` cùng với `followers_1.json` và tất cả phần bổ sung như `followers_2.json`. Tìm trong `connections/followers_and_following`. Hãy dùng các tệp từ cùng một tài khoản và cùng một bản xuất. Công cụ không thể tự động phát hiện phần cuối bị thiếu.

## Ba nhóm có ý nghĩa gì?

Nếu bạn theo dõi **alex** và **sam**, còn **sam** và **lee** theo dõi bạn, thì alex không theo dõi lại bạn, bạn không theo dõi lại lee, còn sam và bạn theo dõi lẫn nhau. Công cụ so sánh tên người dùng không phân biệt chữ hoa chữ thường và chỉ tính một lần các mục trùng. Bạn có thể tìm trong nhóm và sao chép các tên phù hợp, mỗi tên một dòng.

## Tôi có thể biết ai đã bỏ theo dõi mình không?

Một bản xuất chỉ phản ánh một thời điểm. Người không có trong danh sách người theo dõi có thể chưa từng theo dõi bạn. Để kiểm tra thay đổi, hãy so sánh hai danh sách có ngày khác nhau bằng [công cụ so sánh danh sách](../list-comparer/). Việc đổi tên người dùng hoặc vô hiệu hóa tài khoản cũng có thể tạo ra khác biệt.

Việc so sánh diễn ra trong trình duyệt và chỉ đọc các tệp JSON liên quan trong ZIP. Công cụ không đăng nhập Instagram, liên hệ với trang cá nhân hay thay đổi các tài khoản bạn theo dõi. Hãy giữ riêng tư tệp lưu trữ đã tải xuống và danh sách đã sao chép.
