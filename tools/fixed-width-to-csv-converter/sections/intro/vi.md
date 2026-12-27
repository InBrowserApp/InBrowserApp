## Tách báo cáo độ rộng cố định thành cột

Tệp độ rộng cố định lưu mỗi trường tại vị trí xác định. Tên có thể chứa dấu cách và giá trị thiếu có thể chiếm cả cột đệm. Dùng độ rộng trường từ bố cục bản ghi để tách từng dòng mà không đoán ranh giới.

Dán bản ghi hoặc mở tệp UTF-8. Nhập độ rộng theo ký tự, kể cả phần đệm. Với `4,12,*`, trường đầu lấy ký tự 1 đến 4, trường thứ hai lấy 5 đến 16 và trường cuối lấy mọi thứ từ vị trí 17.

## Ví dụ tên có dấu phẩy

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

Sau khi cắt khoảng trắng quanh trường, CSV trông như sau.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Công cụ đặt trường chứa dấu phẩy trong dấu nháy và nhân đôi dấu nháy kép bên trong. Tắt cắt để giữ phần đệm. Dòng trống bị bỏ qua. Dòng ngắn giữ văn bản có sẵn và để trống trường thiếu. Nếu bản ghi quá dài, điều chỉnh độ rộng hoặc thêm cột ký tự đại diện cuối trước khi xuất.

## Kiểm tra bố cục tệp

Độ rộng đếm điểm mã Unicode. Ký tự rộng có thể chiếm hai vị trí màn hình và dấu kết hợp có thể dùng thêm điểm mã. Bố cục theo byte có thể cho ranh giới khác. Với mã hóa cũ, dùng [công cụ chuyển đổi mã hóa văn bản](/vi/tools/text-encoding-converter/). Với dữ liệu phân cách bằng tab, dùng [công cụ đổi dấu phân cách CSV](/vi/tools/csv-delimiter-converter/).

Việc chuyển đổi chạy cục bộ. Phần mềm bảng tính có thể bỏ số 0 đầu hoặc chạy công thức. Nhập mã định danh và trường không đáng tin dưới dạng văn bản. Dùng [trình sửa CSV](/vi/tools/csv-editor/) để kiểm tra bản ghi.
