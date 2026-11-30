## Cách chuyển CSV sang Parquet

Thả tệp CSV mã hóa UTF-8 vào đây hoặc bấm **Chọn tệp CSV**. Trình chuyển đổi tự nhận diện các dấu phân cách thông dụng như dấu phẩy, dấu chấm phẩy, tab và dấu gạch đứng. Nếu kết quả nhận diện chưa đúng, hãy chọn lại dấu phân cách trong menu. Giữ tùy chọn dùng hàng đầu tiên làm tên cột hoặc tắt tùy chọn đó nếu hàng đầu tiên chứa dữ liệu. Bạn có thể thử tệp mẫu để xem cách chuyển đổi mà không cần mở dữ liệu của mình.

Kiểm tra kiểu dữ liệu của từng cột và các giá trị mẫu rồi bấm **Tải Parquet xuống**. Tệp tải xuống là tệp Apache Parquet nén bằng Snappy. Bạn có thể truy vấn bằng DuckDB hoặc đọc tệp trong Python bằng pandas và PyArrow. Parquet lưu dữ liệu theo cột để công cụ phân tích chỉ cần đọc các cột dùng trong truy vấn.

## Kiểu dữ liệu của cột và số 0 ở đầu

CSV lưu các giá trị dưới dạng văn bản. Trình chuyển đổi kiểm tra mọi hàng dữ liệu rồi đề xuất kiểu Parquet cho từng cột, gồm văn bản, số nguyên có dấu 64 bit, số dấu phẩy động độ chính xác kép, Boolean (`true` hoặc `false`) hoặc ngày theo định dạng ISO (`YYYY-MM-DD`). Trường trống và ô bị thiếu trở thành null. Bạn có thể đổi kiểu của một cột thành Văn bản hoặc chọn một kiểu khác phù hợp với các giá trị của cột.

Chuỗi chữ số bắt đầu bằng số 0 mặc định có kiểu Văn bản. Giữ kiểu này cho mã bưu chính, mã sản phẩm và mã khách hàng để `00123` vẫn được lưu dưới dạng `00123`. Nếu chuyển sang số nguyên, giá trị sẽ được lưu thành `123`. Kiểu số độ chính xác kép có thể làm tròn số thập phân. Khi cần giữ nguyên cách viết của số thập phân, hãy chọn Văn bản.

## Xử lý trên thiết bị và chuyển Parquet trở lại CSV

Tệp được đọc và chuyển đổi bằng một tiến trình chạy nền trong trình duyệt. Không có dữ liệu nào được tải lên. Kích thước tệp tối đa phụ thuộc vào bộ nhớ mà trình duyệt có thể sử dụng. Mở Trình xem Parquet qua liên kết trên trang để kiểm tra lược đồ đầu ra, xem các hàng hoặc xuất toàn bộ tệp Parquet sang CSV.
