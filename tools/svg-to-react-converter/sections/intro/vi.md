## Chuyển mã SVG thành component React

Dán mã SVG từ công cụ thiết kế hoặc mở một tệp `.svg`. Thử ví dụ để xem cách màu chuyển sắc và đường dẫn có nét viền được chuyển sang React. Công cụ giữ nguyên `viewBox`, các hình và định nghĩa của SVG như màu chuyển sắc, mặt nạ và đường dẫn cắt. Công cụ dùng tên thuộc tính theo quy ước của React như `className`, `strokeWidth`, `fillRule` và chuyển các khai báo CSS nội tuyến thành đối tượng `style`.

## Chọn JSX hoặc TSX và sử dụng component

Đặt tên cho component, chẳng hạn như `ArrowIcon`. Chọn JSX nếu dùng JavaScript, hoặc TSX nếu dùng TypeScript và muốn khai báo kiểu cho các props của SVG. Sao chép mã hoặc tải tệp `.jsx` hay `.tsx`. Component được xuất mặc định. Khi nhập component vào dự án React, bạn có thể truyền các props như `className`, `width`, `height` hoặc `aria-label` vào phần tử SVG gốc. Mã sử dụng cơ chế chuyển đổi JSX hiện đại.

## Kiểm tra kiểu nhúng và tham chiếu

Công cụ chuyển đổi ngay trong trình duyệt. Bản xem trước hiển thị SVG dưới dạng ảnh nên có thể thiếu phông chữ và ảnh bên ngoài. Component loại bỏ mã lệnh, trình xử lý sự kiện nội tuyến, siêu dữ liệu từ trình chỉnh sửa và HTML nhúng trong `foreignObject`. ID nội bộ và bộ chọn CSS được giữ nguyên. Hãy đặt ID và bộ chọn CSS riêng nếu nhiều SVG trên cùng một trang trùng tên, hoặc nếu bạn hiển thị nhiều bản của một component có ID.
