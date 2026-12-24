## Chia tệp JSON thành các tệp nhỏ

Chọn **Số bản ghi** để nhập theo lô hoặc **Kích thước tệp** theo giới hạn tải lên. Chọn tệp, đặt giới hạn và tải ZIP. Giải nén rồi nhập các phần được đánh số theo thứ tự. Việc xử lý diễn ra trong trình duyệt; mỗi phần đều hợp lệ độc lập.

Tệp JSON phải có mảng ở cấp cao nhất. Với hai bản ghi mỗi tệp, `[1, 2, 3]` thành `[1,2]` và `[3]`. Với 2.500 bản ghi và giới hạn 1.000, ba tệp lần lượt chứa **1.000**, **1.000** và **500** bản ghi. Mảng và đối tượng lồng nhau vẫn ở trong bản ghi cha. ID lớn như `9007199254740993` giữ nguyên mọi chữ số.

## Mảng JSON và JSON Lines

Dùng phần mở rộng `.json` cho mảng. Với `.jsonl` hoặc `.ndjson`, đặt một giá trị JSON hoàn chỉnh trên mỗi dòng. Các dòng trống được bỏ qua. Mỗi tệp đầu ra giữ định dạng đầu vào. Để đổi định dạng trước, dùng [công cụ chuyển đổi JSON và JSONL](/vi/tools/json-jsonl-converter/).

## Cách giới hạn kích thước hoạt động

Một KB bằng 1.000 byte và một MB bằng 1.000.000 byte. Giới hạn bao gồm dấu ngoặc vuông và dấu phẩy của mảng hoặc dấu xuống dòng sau mỗi bản ghi JSON Lines. Giới hạn áp dụng cho từng tệp đã giải nén. Một ký tự có thể chiếm nhiều byte UTF-8. Nếu một bản ghi không vừa, hãy tăng giới hạn.

Dùng tệp UTF-8 tối đa **100 MiB**. Một ZIP có thể chứa tối đa **2.000 tệp**. Nếu cần nhiều phần hơn, hãy tăng số bản ghi hoặc kích thước mỗi tệp. Để gộp lại các mảng, dùng [Gộp tệp JSON](/vi/tools/merge-json-files/) trong giới hạn số lượng và kích thước tệp.
