## Chuyển danh sách Excel thành danh bạ điện thoại

Mở sổ làm việc XLSX hoặc XLS và chọn một trang tính. Mỗi người dùng một hàng. Công cụ đọc các hàng không trống trên trang tính đang hiện được chọn, bao gồm cả hàng đã lọc hoặc ẩn. Hãy xóa những hàng không muốn đưa vào trước khi mở tệp. Việc xử lý diễn ra trong trình duyệt.

Nếu hàng đầu chứa tên cột, hãy giữ tùy chọn hàng đầu được bật. Kiểm tra các cột được đề xuất và ghép những tiêu đề tùy chỉnh. Chữ cái của cột giúp phân biệt các tiêu đề trùng nhau. Nếu danh sách không có tiêu đề, hãy tắt tùy chọn để đưa cả liên hệ đầu tiên vào.

## Kiểm tra tên và số điện thoại

Ví dụ, ghép cột `Client` với họ và tên, cột `Mobile` với số điện thoại. Một hàng có `Alex Rivera` và `+1 202 555 0142` sẽ thành một liên hệ. Nếu họ và tên đầy đủ để trống, công cụ kết hợp họ và tên riêng; nếu vẫn trống, công cụ lần lượt dùng công ty, điện thoại hoặc email. Các hàng không có thông tin nhận diện được tính là đã bỏ qua.

Lưu số điện thoại dưới dạng văn bản để giữ mã quốc gia và số 0 ở đầu. Công cụ có thể giữ số 0 từ định dạng hiển thị đã lưu nhưng không thể khôi phục chữ số Excel đã xóa hoặc làm tròn. Hãy tính lại công thức và lưu sổ làm việc trước khi chuyển đổi.

## Nhập tệp VCF

Tải một tệp vCard 3.0 UTF-8 cho trang tính đã chọn. Mở VCF trong ứng dụng danh bạ hoặc chọn tệp trong mục Nhập của Danh bạ Google. Công cụ xuất một số điện thoại và một địa chỉ email cho mỗi liên hệ. Nhập cùng một danh sách hai lần có thể tạo liên hệ trùng lặp.

Với danh sách CSV, hãy dùng [công cụ chuyển đổi vCard và CSV](../vcard-csv-converter/). Để tách các danh thiếp thành tệp riêng, hãy dùng [công cụ tách VCF](../vcf-splitter/).
