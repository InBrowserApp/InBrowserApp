## Cách đo đường dẫn SVG

Sao chép nội dung thuộc tính `d` của một phần tử `<path>` và dán không có dấu nháy bao quanh. Trình duyệt ước tính tổng độ dài theo đơn vị người dùng SVG cục bộ bằng `getTotalLength()`. Bản xem trước được thu phóng cho vừa mà không đổi số đo. Hộp giới hạn cho phạm vi hình học trước độ rộng nét, dấu và phép biến đổi.

Thử `M0 0 H3 V4 Z`. Hai cạnh đầu dài 3 và 4 đơn vị. Lệnh đóng `Z` thêm đường chéo dài 5 đơn vị, cho chu vi 12. Bỏ `Z` thì chiều dài còn 7.

## Tìm điểm dọc đường cong

Di chuyển thanh trượt để đặt dấu tại một phần trăm tổng quãng đường. Ở 50% trên tam giác khép kín, dấu cách điểm đầu 6 đơn vị tại `(3, 3)`. Trên đường cong Bézier, nửa quãng đường có thể khác điểm tại tham số 0,5. Trình duyệt dùng `getPointAtLength()`. Lệnh di chuyển mới bắt đầu đường dẫn con riêng. Khoảng trống không thêm độ dài nên dấu có thể nhảy.

## Dùng độ dài tạo hoạt ảnh nét

Với một đường liên tục, đặt `stroke-dasharray` và `stroke-dashoffset` bằng độ dài đã sao chép, rồi tạo hoạt ảnh đưa độ lệch về 0 bằng [khung hình chính CSS](/vi/tools/css-animation-generator/). Dùng giá trị không có đơn vị. Nếu phần tử đặt `pathLength`, dùng thang đã khai báo cho giá trị nét đứt. Mỗi đường dẫn con bắt đầu lại mẫu nét đứt.

Cùng đường dẫn có thể trông lớn hoặc nhỏ tùy viewBox, kích thước CSS và phép biến đổi. Một đơn vị người dùng không nhất thiết bằng một pixel màn hình. Kiểm tra toàn bộ hình trong [công cụ xem SVG](/vi/tools/svg-viewer/). Ước tính đường cong và cung có thể hơi khác giữa các trình duyệt.
