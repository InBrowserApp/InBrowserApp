## Tạo bảng kính mờ bằng CSS

Chọn màu phủ sáng hoặc tối, rồi điều chỉnh độ mờ và độ đục trên ảnh mẫu hoặc ảnh từ thiết bị. Với thẻ đặt trên ảnh nhiều chi tiết, hãy thử độ mờ 16 px và độ đục màu phủ 60%. Độ đục càng cao thì nền càng bị che khuất. Ở mức 100%, bảng có màu đặc nên thay đổi độ mờ không tạo ra khác biệt nhìn thấy được.

Sao chép CSS vào bảng định kiểu và thêm `class="glass-panel"` vào thẻ hoặc thanh điều hướng. Tự đặt khoảng đệm và bố cục trong kiểu của bạn. Đặt ảnh hoặc [chuyển sắc CSS](/vi/tools/css-gradient-generator/) phía sau bảng. Ảnh xem trước nằm trong trình duyệt và không có trong CSS được sao chép.

## Vì sao chữ sắc nét nhưng nền lại mờ?

Thuộc tính `backdrop-filter` thay đổi các điểm ảnh phía sau bảng. Nền bán trong suốt cho phép các điểm ảnh đó hiện qua, còn chữ và biểu tượng trên bảng vẫn sắc nét. Đặt `opacity` cho toàn bộ phần tử cũng sẽ làm mờ nội dung của nó. Để làm mờ chính ảnh, hãy dùng [trình tạo bộ lọc CSS](/vi/tools/css-filter-generator/).

Màu phẳng không có chi tiết để làm mờ. Nếu không thấy hiệu ứng, hãy kiểm tra bảng có chồng lên nền không và độ đục hoặc bộ lọc của phần tử cha có giới hạn vùng phía sau không. Làm mờ chỉ là hiệu ứng hình ảnh và không thể che giấu an toàn nội dung nhạy cảm.

## Kiểm tra nền dự phòng và độ tương phản chữ

Quy tắc bắt đầu bằng nền màu đặc. Trình duyệt hỗ trợ bộ lọc nền sẽ áp dụng hiệu ứng kính, trừ khi tùy chọn giảm độ trong suốt được hỗ trợ yêu cầu bảng màu đặc. Chuyển chế độ xem trước nền đặc để so sánh hai phiên bản mà không cần sửa mã.

Kiểm tra độ dễ đọc ở vùng sáng nhất và tối nhất, đặc biệt nếu bảng di chuyển khi cuộn. Với chữ thường, hãy hướng tới tỷ lệ tương phản ít nhất 4,5:1. Lấy mẫu nền thực tế được hiển thị phía sau chữ và kiểm tra bằng [công cụ kiểm tra độ tương phản màu](/vi/tools/color-contrast-checker/).
