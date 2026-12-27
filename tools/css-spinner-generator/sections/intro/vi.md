## Tạo biểu tượng tải cho trang web

Chọn vòng xoay, các chấm nhấp nháy hoặc thanh chuyển động. Đặt chiều rộng theo pixel và thời gian một chu kỳ theo mili giây. Thời gian càng ngắn thì chuyển động càng nhanh. Hãy thử **24 px và 900 ms** để đặt một chỉ báo nhỏ cạnh “Đang lưu thay đổi…”.

Dùng nền tối để kiểm tra màu trên một bề mặt khác. Nền xem trước và nút tạm dừng chỉ có trong công cụ. Chỉ màu của biểu tượng được đưa vào CSS. Văn bản kế thừa màu từ trang, vì vậy hãy [kiểm tra độ tương phản](/vi/tools/color-contrast-checker/) với nền thực tế.

## Đặt HTML và CSS

Dán CSS vào bảng định kiểu và chèn HTML tại nơi cần hiện trạng thái. Hiệu ứng dùng keyframe CSS, không cần thư viện JavaScript hay tệp ảnh. Ứng dụng quyết định khi nào trạng thái xuất hiện, bị xóa hoặc được thay bằng kết quả.

Vòng xoay quay một vòng mỗi chu kỳ. Các chấm và thanh dùng ba phần tử với độ trễ lệch nhau. Để dùng nhiều thiết kế trên một trang, hãy đặt tên riêng cho từng bộ lớp và keyframe rồi cập nhật các tham chiếu. Dùng [công cụ tạo hoạt ảnh CSS](/vi/tools/css-animation-generator/) để tạo chuyển tiếp tùy chỉnh giữa hai trạng thái.

## Giữ thông báo tải hữu ích khi không có chuyển động

HTML tạo ra dùng `role="status"` cho vùng trạng thái được thông báo sau khi trình đọc màn hình đọc xong nội dung hiện tại và `aria-hidden="true"` cho hình trang trí. Để thông báo được đọc đáng tin cậy, hãy đặt sẵn một vùng trạng thái rỗng trên trang và cập nhật nội dung khi bắt đầu xử lý. Tránh lặp lại thông báo sau mỗi chu kỳ.

Hiệu ứng chỉ chạy khi `prefers-reduced-motion: no-preference` khớp. Khi giảm chuyển động, hình đứng yên và thông báo vẫn hiển thị. Dùng vòng xoay khi không biết lượng công việc còn lại. Nếu biết phần trăm hoàn thành, phần tử `<progress>` có nhãn có thể cung cấp thông tin hữu ích hơn.
