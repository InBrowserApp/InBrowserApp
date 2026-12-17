## Cách thêm bóng cho văn bản

Chọn bóng mềm, hiệu ứng phát sáng hoặc xếp lớp. Nhập tiêu đề và đặt màu chữ, màu nền phù hợp với trang. Bản xem trước dùng các màu này, nhưng **Sao chép CSS** chỉ sao chép khai báo `text-shadow`. Hãy dán khai báo vào quy tắc CSS của tiêu đề.

Ví dụ, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` tạo bóng đen dưới chữ 3 pixel, với bán kính mờ 6 pixel và độ mờ đục 30%. Độ lệch đầu tiên dịch bóng sang phải, độ lệch thứ hai dịch xuống dưới. Giá trị âm dịch sang trái hoặc lên trên. Bán kính mờ bằng không tạo cạnh sắc nét.

## Xếp lớp bóng để tạo hiệu ứng phát sáng hoặc cạnh rõ nét

Thêm tối đa bốn lớp và chọn một lớp để chỉnh sửa. Bóng đầu tiên trong danh sách phân tách bằng dấu phẩy xuất hiện trước các bóng khác, phía sau chữ. Đưa một lớp ra trước để lớp đó gần chữ hơn trong thứ tự vẽ.

Để tạo hiệu ứng phát sáng, đặt cả hai độ lệch bằng không và kết hợp bóng hẹp, sáng với bóng rộng, mềm hơn. Để tạo hiệu ứng xếp lớp, đặt độ mờ bằng không và tăng cả hai độ lệch ở mỗi lớp tiếp theo. Kiểm tra chữ vẫn dễ đọc ở kích thước dự định sử dụng.

## Bóng chữ hay bóng hộp?

Thuộc tính `text-shadow` đi theo hình dạng chữ và không có bán kính lan rộng hay tùy chọn bóng bên trong. Để tạo bóng cho khung chữ nhật phía sau văn bản, hãy dùng [Trình tạo bóng hộp CSS](/vi/tools/css-box-shadow-generator/).
