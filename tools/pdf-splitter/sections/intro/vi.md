## Tách PDF thành các chương hoặc trích xuất trang đã chọn

Mở PDF và chọn **Tách theo dấu trang** để chia sổ tay, báo cáo hoặc sách có dấu trang thành các tệp chương riêng. Để chỉ giữ vài trang, hãy dùng **Phạm vi trang** hoặc lưới trang. Cả hai cách đều chạy cục bộ trong trình duyệt.

## Cách tách PDF theo dấu trang

1. Chọn **Tách theo dấu trang**. Bắt đầu với cấp 1 cho các chương chính. Nếu PDF có dấu trang lồng nhau, chọn cấp 2 sẽ bao gồm cả chương và các mục con.
2. Kiểm tra tên tệp và phạm vi trang. Mỗi tệp kết thúc ngay trước khi chương tiếp theo bắt đầu. Các số ở đầu tên tệp giữ thứ tự trang ngay cả khi tiêu đề trùng nhau.
3. Chọn **Tạo ZIP**, rồi **Tải ZIP xuống** để lưu các PDF riêng.

Ví dụ, nếu báo cáo 20 trang có dấu trang chương tại trang 3, 8 và 15, ZIP sẽ chứa phần mở đầu ở trang 1–2 và ba chương ở trang 3–7, 8–14 và 15–20. Các dấu trang trên cùng một trang chỉ tạo một lần tách. Dấu trang ở giữa trang sẽ bắt đầu chương từ đầu trang đó.

Các liên kết trực tiếp đến trang nằm ngoài từng tệp đầu ra sẽ bị xóa khi sao chép trang. Mục lục được in có thể không có dấu trang PDF. Liên kết bên ngoài và dấu trang không có trang đích sẽ bị bỏ qua. Để tự đặt điểm bắt đầu chương, hãy thêm dấu trang trong [Trình chỉnh sửa dấu trang PDF](../pdf-bookmark-editor/) hoặc tự nhập phạm vi.

## Cách hoạt động của phạm vi trang

Dùng các số trang và phạm vi bao gồm cả hai đầu, phân tách bằng dấu phẩy.
`1-3,5,8-10` chọn các trang 1, 2, 3, 5, 8, 9 và 10. Một trang chỉ có thể xuất
hiện một lần trong biểu thức, và các phạm vi giảm dần như `7-4` sẽ bị từ chối
để thứ tự đầu ra luôn rõ ràng và dễ đoán.

Với đầu ra là một PDF duy nhất, các trang đã chọn được sao chép vào một tài liệu
mới theo thứ tự hiển thị trong biểu thức phạm vi. Với nhiều PDF đầu ra, “một tệp
cho mỗi phạm vi” giữ từng đoạn đã nhập cùng nhau, còn “một tệp cho mỗi trang”
tạo một PDF riêng cho từng trang đã chọn.

## Ghi chú về quyền riêng tư

PDF được xử lý cục bộ trong trình duyệt của bạn và không được công cụ này tải
lên. Các liên kết tải xuống đã tạo là URL đối tượng tạm thời chỉ tồn tại trong
tab hiện tại. Hãy xem lại các tệp kết quả trước khi chia sẻ, vì các trang được
sao chép vẫn có thể chứa siêu dữ liệu nhúng, chú thích, giá trị biểu mẫu hoặc
nội dung ẩn từ tài liệu gốc.

## Hạn chế

PDF được mã hóa, được bảo vệ bằng mật khẩu hoặc bị hỏng có thể không mở được
trong thư viện PDF phía trình duyệt. Trình tách này sao chép các trang vào PDF
mới, nhưng đây không phải là công cụ che xóa trực quan và không bảo
đảm loại bỏ toàn bộ siêu dữ liệu của tài liệu. Để che xóa pháp lý, sửa khả năng
truy cập hoặc tối ưu hóa nâng cao, hãy dùng một trình chỉnh sửa PDF chuyên dụng
sau khi tách.
