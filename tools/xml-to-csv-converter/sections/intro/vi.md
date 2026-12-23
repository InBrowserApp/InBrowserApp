## Chuyển bản ghi XML thành hàng bảng tính

Dán XML hoặc mở tệp UTF-8. Công cụ gợi ý phần tử lặp; kiểm tra đường dẫn và số lần khớp, rồi chọn dấu phẩy, chấm phẩy hoặc tab và tải kết quả. Việc xử lý diễn ra trong trình duyệt.

Ví dụ với hai phần tử `<item>` trong `<catalog>`, chọn `/catalog/item` để có hai hàng. Mục `<item id="007"><name>Tea</name></item>` tạo `item/@id` và `item/name` với giá trị `007` và `Tea`. Nhập cột ID dưới dạng văn bản để giữ số không đầu.

## Trường XML lồng nhau được xử lý thế nào?

- Tên phần tử tạo đường dẫn phân cách bằng `/`. Thuộc tính bắt đầu bằng `@`. Tiền tố không gian tên được giữ, còn khai báo không gian tên bị bỏ.
- Trường lặp dùng cột riêng như `item/tag` và `item/tag[2]`. Giá trị thiếu và trường rỗng hiện thành ô trống. Các cột theo thứ tự trường xuất hiện lần đầu.
- Chọn phần tử hàng sâu hơn sẽ loại tổ tiên và phần tử cùng cấp. Ví dụ `/catalog/item/tag` cho một hàng mỗi thẻ, không có ID mặt hàng.

## Cần kiểm tra gì trước khi mở CSV?

Trường chứa dấu phân cách, dấu nháy hoặc xuống dòng được đặt trong dấu nháy tự động. Công cụ cho phép thêm dấu nháy đơn trước giá trị có thể chạy như công thức bảng tính; tùy chọn này bật mặc định. Hãy giữ bật với dữ liệu lạ.

CSV phù hợp nhất với bản ghi đều đặn. Nó không giữ được thứ tự văn bản xen với phần tử con hay phân biệt giá trị thiếu và rỗng. Với dữ liệu phân cấp, dùng [công cụ chuyển XML sang JSON](/vi/tools/xml-to-json-converter/). Để sửa bảng kết quả, mở [trình chỉnh sửa CSV](/vi/tools/csv-editor/).
