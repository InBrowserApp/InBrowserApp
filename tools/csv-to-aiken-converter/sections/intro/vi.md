## Nhập câu hỏi từ bảng tính vào Moodle

Dùng [định dạng Aiken](https://docs.moodle.org/en/Aiken_format) cho câu hỏi trắc nghiệm có một đáp án đúng. Dán các ô từ Excel hoặc Google Sheets kèm hàng tiêu đề, hoặc mở tệp CSV hay TSV UTF-8. Câu hỏi và đáp án nằm trong trình duyệt này.

1. Dùng đúng tiêu đề `Question,A,B,C,Answer`. Giữ tên đầu và cuối bằng tiếng Anh. Dùng 2 đến 26 cột lựa chọn liên tiếp từ `A`.
2. Mỗi hàng ghi một câu hỏi. Nhập chữ cái đúng vào `Answer`. Để trống các lựa chọn không dùng ở bên phải, trước đáp án.
3. Kiểm tra bản xem trước và tải tệp TXT. Trong ngân hàng câu hỏi Moodle, chọn **Nhập**, chọn **định dạng Aiken**, tải tệp lên và kiểm tra đáp án trước khi dùng bài kiểm tra.

## Một hàng trở thành câu hỏi như thế nào

Với tiêu đề trên, `6 × 7 bằng bao nhiêu?,42,36,,A` để trống C. Moodle đọc chữ cái đáp án theo thứ tự trong tệp, kể cả khi các lựa chọn được xáo trộn sau đó.

```text
6 × 7 bằng bao nhiêu?
A) 42
B) 36
ANSWER: A
```

## Sửa lỗi nhập thường gặp

- Phân cách cột bằng dấu phẩy, tab hoặc dấu chấm phẩy. Trong tệp phân cách bằng dấu phẩy, đặt câu hỏi chứa dấu phẩy trong dấu nháy kép. Dùng [Trình sửa CSV](/vi/tools/csv-editor/) để kiểm tra cột bị lệch.
- Giữ mỗi câu hỏi và lựa chọn trên một dòng. Moodle đọc dòng bắt đầu bằng `A)` hoặc `B.` là lựa chọn và `ANSWER:` là đáp án. Hãy viết lại câu hỏi bắt đầu như vậy.
- Số bản ghi tính hàng tiêu đề là 1 và bỏ qua dòng trống. Sửa bản ghi được chỉ định để xuất. Dùng GIFT hoặc Moodle XML cho nhiều đáp án đúng hoặc phản hồi.

Với ghi chú học tập hai cột, dùng [Công cụ tạo thẻ ghi nhớ](/vi/tools/flashcard-maker/) để luyện tập trong trình duyệt.
