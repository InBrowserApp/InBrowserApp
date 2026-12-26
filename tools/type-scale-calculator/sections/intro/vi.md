## Tạo thang cỡ chữ cho trang web

Lấy cỡ chữ của phần nội dung làm cơ sở. Thử tỷ lệ 1,125 để nhãn và đoạn văn chênh nhau ít hoặc 1,25 để các cấp tiêu đề khác biệt rõ hơn. Chọn số bậc lớn và nhỏ hơn cỡ cơ sở. Nhập một tiêu đề thực tế để so sánh các cỡ với phông chữ có sẵn trong trình duyệt.

## Cách tính từng bậc

Mỗi lần lên một bậc, nhân cỡ chữ với tỷ lệ. Khi xuống một bậc, chia cho tỷ lệ đó. Công thức là `size = base × ratio^step`. Với cỡ cơ sở 16 px và tỷ lệ 1,25, hai bậc kế tiếp là 20 px và 25 px. Bậc ngay dưới là 12,8 px. Hãy kiểm tra xem chữ nhỏ có dễ đọc ở mức thu phóng dự kiến không.

## Dùng biến CSS

Cỡ chữ của phần tử gốc html có thể khác cỡ cơ sở của nội dung. Nếu cỡ chữ gốc là 16 px thì 20 px tương đương `1.25rem`. Đổi cỡ chữ gốc thành 20 px thì cùng giá trị 20 px đó bằng `1rem`. Dùng [Công cụ chuyển đổi px, rem và em](../px-rem-em-converter/) để so sánh từng giá trị.

Dán khối `:root` vào tệp CSS. Dùng `font-size: var(--step-0);` cho nội dung và `font-size: var(--step-2);` cho tiêu đề nếu thang có bậc này. Các bậc âm có tên như `--step--1`. Những biến này không thay đổi cỡ chữ của phần tử gốc. Nếu muốn tiêu đề lớn dần khi vùng hiển thị rộng ra, hãy dùng [Công cụ tính CSS clamp()](../css-clamp-calculator/) để nội suy giữa hai cỡ chữ.
