## Tạo sơ đồ Venn từ các danh sách

Dán danh sách vào từng tập A và B, mỗi dòng một phần tử. Chọn “Thêm tập C” để vẽ sơ đồ gồm ba hình tròn. Đặt tên ngắn cho từng tập để dễ nhận biết trên hình. Ví dụ, nhập danh sách mã sản phẩm của ba cửa hàng, mỗi cửa hàng một tập, để xem sản phẩm nào có bán ở cả ba nơi.

Công cụ bỏ qua dòng trống và khoảng trắng ở đầu hoặc cuối dòng. Trong mỗi tập, một phần tử chỉ được tính một lần dù xuất hiện trên nhiều dòng. Vì có phân biệt chữ hoa và chữ thường, `ID7` và `id7` được tính là hai phần tử khác nhau. Nếu hai danh sách dùng dấu phân cách hoặc cách viết hoa khác nhau, hãy thử [Trình so sánh danh sách](/vi/tools/list-comparer/).

## Cách đọc phần giao

Giả sử A gồm 1, 2, 3, 4 và B gồm 3, 4, 5, 6, còn C gồm 2, 4, 6, 8. Vùng giữa nơi cả ba hình tròn giao nhau chỉ có phần tử 4. Vùng chung của A và B nằm ngoài C chỉ có phần tử 3. Để đếm tất cả phần tử thuộc giao của A và B, cần tính cả hai vùng. Kết quả là hai phần tử 3 và 4.

Hợp của các tập là tập gồm tất cả phần tử phân biệt, trong ví dụ này là 7 phần tử. Mỗi phần tử nằm trong đúng một vùng. Kích thước các hình tròn và phần chồng lên nhau không thay đổi ngay cả khi một vùng có 0 phần tử. Hãy so sánh số lượng dựa trên các con số trong hình.

## Sao chép phần tử hoặc lưu ảnh

Chọn một vùng để xem và sao chép các phần tử trong đó, mỗi dòng một phần tử. Tải PNG để dùng trong bài thuyết trình hoặc SVG để có thể phóng to, thu nhỏ mà vẫn giữ độ nét. Ảnh hiển thị tên các tập và số phần tử của mỗi vùng, không liệt kê từng phần tử. Tải lại trang sẽ xóa các chỉnh sửa, vì vậy hãy lưu riêng các danh sách nếu bạn cần dùng lại.
