## Gộp tệp JSON theo thứ tự

Chọn ít nhất hai tệp JSON UTF-8. Mỗi tệp phải chứa một giá trị JSON hoàn chỉnh. Di chuyển tệp lên xuống để đặt thứ tự, hoặc sắp xếp theo tên để `part2.json` đứng trước `part10.json`. Kiểm tra bản xem trước, sau đó sao chép kết quả hoặc tải `merged.json`. Việc xử lý diễn ra trong trình duyệt.

## Gộp mảng và đối tượng lồng nhau

Với các trang riêng của phản hồi API, gộp `[1, 2]` và `[2, 3]` được `[1, 2, 2, 3]`. Thứ tự và phần tử trùng được giữ lại. Mảng trong đối tượng tuân theo cùng quy tắc.

Với tệp cấu hình, các đối tượng được gộp theo từng khóa. Kết hợp `{"ui":{"theme":"light","size":12}}` với `{"ui":{"theme":"dark"}}` giữ `size` là 12 và đổi `theme` thành `"dark"`. Khi hai giá trị tương ứng không cùng là mảng hoặc không cùng là đối tượng, giá trị sau được dùng. Điều này cũng áp dụng cho `null`: nó thay giá trị trước thay vì xóa khóa. Kiểm tra số giá trị bị thay trước khi tải.

## Giữ riêng từng tài liệu

Chọn **mỗi tệp là một phần tử mảng** để giữ nguyên từng giá trị gốc, kể cả chuỗi, số và kiểu hỗn hợp. Ví dụ `[1, 2]` và `[3]` thành `[[1, 2], [3]]`. Các chữ số của ID số lớn được giữ nguyên.

Với tệp có một giá trị JSON trên mỗi dòng, hãy dùng [công cụ chuyển đổi JSON và JSONL](/vi/tools/json-jsonl-converter/) trước. Để kiểm tra thay đổi giữa hai phiên bản, dùng [công cụ so sánh JSON](/vi/tools/json-diff-path/).
