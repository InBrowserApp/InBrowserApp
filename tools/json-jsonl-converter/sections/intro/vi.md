## Chuyển mảng JSON sang JSON Lines

Chọn **JSON → JSONL** rồi dán một mảng JSON. Nhấn **Chuyển sang JSONL** để đưa mỗi phần tử vào một dòng riêng. Khi bạn mở tệp UTF-8 hoặc dùng dữ liệu mẫu, công cụ sẽ chuyển đổi ngay. Nếu tệp có đuôi `.jsonl` hoặc `.ndjson`, công cụ tự động chọn chiều chuyển đổi ngược lại.

Ví dụ, một API có thể trả về hai sự kiện trong cùng một mảng.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Tệp JSONL chứa hai bản ghi. Không có dấu ngoặc vuông bao quanh cả hai bản ghi hay dấu phẩy giữa các dòng.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Chuyển JSONL hoặc NDJSON thành mảng JSON

Chọn **JSONL → JSON** để gộp các mục nhật ký hoặc bản ghi đã xuất thành một mảng. Mỗi dòng không trống phải chứa một giá trị JSON hoàn chỉnh. Một bản ghi có thể là đối tượng, chuỗi, số, giá trị boolean, `null` hoặc mảng. Mảng lồng bên trong vẫn là một phần tử duy nhất.

Công cụ bỏ qua các dòng trống. Nếu một bản ghi chưa hoàn chỉnh, công cụ sẽ báo số dòng trong tệp gốc. Hãy sửa dòng đó rồi chuyển đổi lại hoặc mở [Trình xem và kiểm tra JSONL](/vi/tools/jsonl-viewer/) để xem từng bản ghi.

## Những gì được giữ nguyên khi chuyển đổi?

Công cụ giữ nguyên thứ tự bản ghi, các ID là số nguyên lớn như `9007199254740993` và khoảng trắng trong chuỗi. Hãy viết ký tự xuống dòng trong chuỗi dưới dạng `\n` để toàn bộ bản ghi nằm trên một dòng. Một đối tượng JSON riêng lẻ được chuyển thành một dòng. Khi chuyển dòng đó trở lại JSON, bạn sẽ nhận được một mảng chứa đối tượng đó. Mảng rỗng tạo ra tệp JSONL rỗng.

Tệp được xử lý ngay trong trình duyệt của bạn. Bạn có thể sao chép hoặc tải xuống toàn bộ kết quả ngay cả khi bản xem trước đã được rút gọn. Nếu muốn đưa mỗi đối tượng vào một hàng riêng trong bảng tính, hãy dùng [Công cụ chuyển JSONL sang CSV](/vi/tools/jsonl-to-csv-converter/).
