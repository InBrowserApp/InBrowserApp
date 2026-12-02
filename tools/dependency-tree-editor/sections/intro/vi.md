## Cách vẽ cây cú pháp phụ thuộc của câu

Dùng câu ví dụ hoặc nhập một câu có dấu cách phân tách từng đơn vị, kể cả dấu câu. Chọn **Dùng các đơn vị đã nhập** để bắt đầu gán nhãn. Mỗi hàng ứng với một đơn vị trong câu. Mỗi mũi tên xuất phát ở từ trung tâm, hướng tới đơn vị phụ thuộc và mang nhãn quan hệ giữa hai đơn vị. Cây tự cập nhật khi bạn sửa các hàng.

## Chọn từ trung tâm và quan hệ phụ thuộc

Trong ví dụ `She reads books .`, `reads` là nút gốc. Chọn `reads` làm từ trung tâm của `She` rồi nhập `nsubj` cho quan hệ chủ ngữ. Chọn `reads` làm từ trung tâm của `books` rồi nhập `obj` cho quan hệ tân ngữ. Dùng `punct` cho dấu câu. Một cây phụ thuộc cơ bản hoàn chỉnh có một nút gốc, và từ mỗi đơn vị còn lại đều có thể lần theo các từ trung tâm để đến gốc.

## Dùng lại cây cú pháp phụ thuộc dưới dạng CoNLL-U hoặc SVG

Chọn **Nhập CoNLL-U** để dán một câu đã gán nhãn. Trình chỉnh sửa cập nhật các cột `HEAD` và `DEPREL` ở những dòng chứa từ, đồng thời giữ các trường và dòng chú thích còn lại trong tệp tải xuống. Chọn **Tải CoNLL-U xuống** để dùng lại dữ liệu đã gán nhãn hoặc **Tải SVG xuống** để đưa sơ đồ vào phiếu bài tập, trang chiếu hoặc tài liệu. Xem [hướng dẫn định dạng Universal Dependencies](https://universaldependencies.org/format.html) để tra ý nghĩa của mười cột.
