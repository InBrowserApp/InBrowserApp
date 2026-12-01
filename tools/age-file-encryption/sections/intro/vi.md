## Mã hóa tệp theo định dạng age

Mở **Mã hóa** và chọn tệp. Chọn **Cụm mật khẩu** để bảo vệ bằng cụm mật khẩu bạn có thể nhớ hoặc dùng **Khóa công khai của người nhận** để mã hóa cho người có khóa age. Nhập mỗi người nhận trên một dòng hoặc chọn tệp người nhận. Mỗi người nhận trong danh sách có thể giải mã tệp `.age` bằng khóa bí mật của mình. Sau khi mã hóa, chọn **Tải tệp**.

## Giải mã tệp age trong trình duyệt

Mở **Giải mã** và chọn tệp age nhị phân hoặc ASCII-armored. Nhập cụm mật khẩu ban đầu hoặc chọn **Khóa bí mật** rồi nhập khóa hoặc chọn tệp định danh của khóa. Trình duyệt kiểm tra tệp mã hóa trước khi cung cấp kết quả. Tên tệp giải mã được gợi ý dựa trên tên tệp đã chọn vì age lưu nội dung tệp.

## Dùng cùng các tệp với dòng lệnh age

Công cụ hỗ trợ khóa công khai age gốc `age1` và khóa lai `age1pq1` cùng các khóa bí mật tương ứng. Ví dụ, `age -p -o report.pdf.age report.pdf` tạo tệp mã hóa bằng cụm mật khẩu, còn `age -d -i key.txt -o report.pdf report.pdf.age` mở tệp mã hóa cho người nhận. Tệp dùng cụm mật khẩu có hệ số công việc trên 18 cần age CLI. Trình duyệt xử lý tệp và thông tin xác thực cục bộ.
