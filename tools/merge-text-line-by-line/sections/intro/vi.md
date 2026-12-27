## Cách ghép hai cột theo từng dòng

Dán mỗi danh sách vào một cột theo cùng thứ tự. Dòng đầu tiên ghép với dòng đầu tiên, dòng thứ hai ghép với dòng thứ hai, và cứ tiếp tục như vậy. Bạn có thể ghép tên với địa chỉ email, ghép họ và tên hoặc thêm nhãn vào mã sản phẩm mà không cần công thức bảng tính.

Ví dụ, dán các mã sản phẩm và nhãn sau vào hai cột riêng. Chọn **Tùy chỉnh** và nhập `-` với một dấu cách ở mỗi bên dấu gạch nối.

| Cột thứ nhất | Cột thứ hai | Văn bản đã ghép |
| ------------ | ----------- | --------------- |
| A01          | Blue        | A01 - Blue      |
| A02          |             | A02 -           |
| A03          | Red         | A03 - Red       |

Dòng trống giúp `Red` vẫn ghép với `A03`. Kết quả thứ hai vẫn kết thúc bằng dấu phân cách, bao gồm cả dấu cách cuối.

## Nếu hai danh sách có độ dài khác nhau thì sao?

Danh sách dài hơn quyết định số dòng kết quả. Các mục thiếu được để trống và dấu phân cách vẫn xuất hiện trên mọi dòng. Một ký tự xuống dòng ở cuối cột kết thúc dòng cuối; mỗi ký tự xuống dòng thêm vào tạo một dòng trống. Dấu cách và các mục trùng lặp được giữ nguyên.

Chọn **Tab** để dán vào hai cột bảng tính, **Dấu cách** cho tên hoặc **Không có** để nối trực tiếp các đoạn mã. Dùng **Đổi chỗ hai cột** để đảo thứ tự. Sao chép kết quả hoặc tải tệp văn bản UTF-8. Các giá trị là văn bản thuần, vì vậy hãy kiểm tra dữ liệu không đáng tin cậy trước khi dán vào bảng tính có thực thi công thức.

## Khi thứ tự dòng khác nhau

Nếu các danh sách được sắp xếp khác nhau, hãy [ghép tệp CSV theo cột khớp nhau](../join-csv-files/), chẳng hạn mã sản phẩm. Để ghép mỗi mục với mọi lựa chọn có thể, hãy dùng [Trình tạo tổ hợp danh sách](../list-combination-generator/). Để nối toàn bộ tài liệu theo thứ tự, hãy [ghép tệp văn bản](../merge-text-files/).
