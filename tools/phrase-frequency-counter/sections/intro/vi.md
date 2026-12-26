## Tìm cụm từ lặp lại như thế nào?

Dán bản thảo hoặc câu trả lời khảo sát. Bắt đầu với hai từ mỗi cụm để tìm các cặp lặp lại. Chọn một từ để xem tần suất từ, hoặc ba đến năm từ cho biểu thức dài hơn. Dùng bộ lọc để tìm cụm chứa một từ hoặc một phần của từ, rồi tải các dòng phù hợp dưới dạng CSV UTF-8.

## Số lần và tỷ lệ được tính thế nào?

Một chuỗi từ liên tiếp được gọi là **n-gram**. Hai từ là bigram, ba từ là trigram. Cửa sổ đếm dịch từng từ một nên các lần xuất hiện có thể chồng lấn.

Ví dụ **đỏ xanh đỏ xanh** có ba cặp: **đỏ xanh** xuất hiện hai lần và **xanh đỏ** một lần, tương ứng **66,67%** và **33,33%**. Mẫu số là tổng số lần xuất hiện ở độ dài đã chọn, kể cả sau khi lọc. Nếu bằng nhau, kết quả theo thứ tự xuất hiện đầu tiên.

## Những gì được tính là một từ?

Trình duyệt nhận diện từ theo ngôn ngữ trang và cũng tính số. Xuống dòng hoặc dấu câu đứng riêng kết thúc chuỗi, vì vậy hai câu trả lời trên các dòng khác nhau không tạo thành một cụm. Trình duyệt có thể giữ dấu câu bên trong từ như dấu nháy đơn.

Chữ hoa và chữ thường được gộp trừ khi bật phân biệt. Các từ có đuôi khác nhau vẫn được tính riêng. Dùng [Thống kê văn bản](/vi/tools/text-statistics/) để xem thời gian đọc và tổng số từ, hoặc [Công cụ tạo đám mây từ](/vi/tools/word-cloud-generator/) để trực quan hóa từng từ.

Giới hạn là 50.000 đơn vị mã UTF-16; một số ký tự như emoji được tính là hai đơn vị.
