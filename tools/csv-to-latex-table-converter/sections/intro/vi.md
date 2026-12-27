## Cách tạo bảng LaTeX từ CSV hoặc các ô Excel

Dán CSV hoặc các ô từ Excel hay Google Trang tính, hoặc mở tệp CSV hay TSV mã hóa UTF-8. Công cụ nhận diện dấu phẩy, tab, dấu chấm phẩy và gạch đứng. Nếu số cột chưa đúng, hãy tự chọn dấu phân cách. Với cả sổ làm việc, hãy [xuất một trang tính sang CSV](../spreadsheet-data-export/) trước.

Kiểu căn áp dụng cho tất cả các cột. Bật tiêu đề cột để in đậm hàng đầu và kẻ một đường bên dưới. Dán mã vào thân tài liệu hoặc lưu thành `table.tex` rồi chèn bằng `\input{table.tex}`. Tệp chỉ chứa đoạn mã `tabular`. Để thêm chú thích hoặc đánh số, đặt đoạn mã trong môi trường `table`.

## Ký tự đặc biệt được xử lý thế nào?

Hàng dữ liệu `"Research & development",25%` trở thành `Research \& development & 25\% \\`. Dấu & đầu tiên được in ra, dấu thứ hai phân cách các cột. Dấu ngoặc kép bao quanh trường được bỏ khi đọc dữ liệu. Các giá trị như `0012` vẫn giữ số 0 ở đầu.

Dấu đô la, gạch dưới và gạch chéo ngược được coi là văn bản. Dấu xuống dòng trong ngoặc kép được thay bằng khoảng trắng. Hãy thêm công thức sau khi chuyển đổi. Với nhiều ngôn ngữ, có thể dùng XeLaTeX và phông chữ hỗ trợ các ký tự cần thiết.

## Đường kẻ mặc định hay booktabs?

Mặc định, `\hline` không cần gói bổ sung. Để có khoảng cách rộng hơn và đường kẻ đậm nhạt khác nhau như trong bài báo khoa học, bật **booktabs** rồi thêm `\usepackage{booktabs}` trước `\begin{document}`. Mã dùng `\toprule` ở đầu bảng, `\midrule` dưới hàng tiêu đề và `\bottomrule` ở cuối bảng.

Văn bản dài không tự xuống dòng và bảng không tự chia qua nhiều trang. Xóa cột thừa trong [trình chỉnh sửa CSV](../csv-editor/) rồi kiểm tra trong tài liệu hoặc [trình xem trước LaTeX](../latex-previewer/).
