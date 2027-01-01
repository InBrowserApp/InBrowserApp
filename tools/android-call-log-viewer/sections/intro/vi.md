## Cách xem bản sao lưu nhật ký cuộc gọi Android

Khi tạo bản sao lưu bằng SMS Backup & Restore của SyncTech, hãy chọn sao lưu cả nhật ký cuộc gọi. Sao chép tệp XML chứa nhật ký cuộc gọi sang thiết bị này rồi mở tại đây. Nếu là tệp ZIP, hãy giải nén trước. Chọn tệp XML mã hóa UTF-8 có dung lượng tối đa 32 MiB và không quá 100000 cuộc gọi. Với tệp tin nhắn được lưu riêng, hãy dùng công cụ [chuyển bản sao lưu SMS sang CSV](/vi/tools/sms-backup-to-csv-converter/).

## Tìm cuộc gọi nhỡ hoặc xem tổng thời lượng gọi

Cuộc gọi mới nhất xuất hiện đầu tiên. Bạn có thể tìm theo tên trong danh bạ hoặc số điện thoại rồi chọn loại cuộc gọi. Ví dụ, nhập một số điện thoại và chọn “Cuộc gọi nhỡ” để xem những cuộc gọi bạn đã bỏ lỡ từ số đó. Cuộc gọi bạn từ chối và cuộc gọi bị chặn được xếp vào hai nhóm riêng. Trong các bản sao lưu cũ, số điện thoại ẩn có thể để trống hoặc hiển thị dưới dạng mã số âm.

Số cuộc gọi và tổng thời lượng được tính trên tất cả kết quả phù hợp, kể cả các mục trùng lặp. Thời lượng hiển thị theo giờ, phút và giây. Ví dụ, hai cuộc gọi đi kéo dài 90 giây và 45 giây có tổng thời lượng là `00:02:15`. Công cụ cộng thời lượng đã ghi lại mà không áp dụng quy tắc tính cước của nhà mạng. Thời gian hiển thị theo UTC nên ngày có thể khác với ngày trên điện thoại.

## Xuất nhật ký cuộc gọi sang bảng tính

Tải danh sách đã lọc xuống dưới dạng tệp CSV mã hóa UTF-8. Mỗi dòng gồm ngày giờ theo UTC, thời gian Unix gốc tính bằng mili giây, số điện thoại, tên liên hệ, loại cuộc gọi và mã tương ứng, thời lượng tính bằng giây cùng mã trạng thái hiển thị số người gọi nếu có. Tệp không chứa mã định danh SIM hay các chữ số bấm thêm sau khi quay số. Xem [mô tả các trường XML của SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) để biết thêm về dữ liệu gốc.

Hãy nhập số điện thoại dưới dạng văn bản để giữ các số 0 ở đầu. Công cụ thêm dấu nháy đơn trước những giá trị mà bảng tính có thể hiểu là công thức, kể cả số điện thoại bắt đầu bằng dấu cộng. Toàn bộ dữ liệu được xử lý trong trình duyệt này. Hãy giữ tệp đã tải xuống ở chế độ riêng tư hoặc [che các cột chứa thông tin nhạy cảm](/vi/tools/csv-column-redactor/) trước khi chia sẻ.
