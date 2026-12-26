## Cách xóa dấu khỏi chữ cái Latin

Dán danh sách hoặc đoạn văn rồi sao chép kết quả. Ví dụ, `Crème brûlée, São Paulo, Hà Nội` trở thành `Creme brulee, Sao Paulo, Ha Noi`. Chữ hoa, chữ thường, dấu câu và ngắt dòng được giữ nguyên. Việc chuyển đổi diễn ra trong trình duyệt.

Cách này hữu ích khi đối chiếu tên giữa các bảng tính hoặc chuẩn bị từ khóa cho hệ thống bỏ qua dấu. Hãy giữ nguyên cách viết gốc để hiển thị. Các từ khác nhau như `año` và `ano` trong tiếng Tây Ban Nha có thể trở nên giống nhau, vì vậy hãy kiểm tra kết quả đối chiếu trước khi gộp bản ghi.

## Tại sao một số chữ cái không thay đổi?

Các chữ như `ø` và `ł` không được tách thành chữ cái cơ sở và dấu trong Unicode. Bật tùy chọn thay thế thêm để đổi `Đà Nẵng` thành `Da Nang`, `Łódź` thành `Lodz` và `Straße` thành `Strasse`. Tùy chọn này dùng các phép thay thế gần đúng sau, bao gồm cả chữ hoa tương ứng nếu có.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Các phép thay thế này không đảm bảo kết quả là ASCII. Các hệ chữ khác và emoji được giữ nguyên. Để tạo thành phần URL viết thường có dấu phân cách, hãy dùng [Trình tạo slug](../slug-generator/).

## Vì sao cùng một dấu có thể được lưu theo nhiều cách

Chữ `é` có thể là một ký tự hoặc là `e` theo sau bởi dấu sắc kết hợp. Công cụ dùng phép phân rã chính tắc Unicode để tách dấu khỏi chữ cái Latin và xóa dấu trong cả hai cách biểu diễn. Để so sánh các điểm mã mà vẫn giữ dấu, hãy thử [Trình chuẩn hóa Unicode](../unicode-normalizer/).
