## Mở schema GraphQL

Dán nội dung ngôn ngữ định nghĩa schema GraphQL (SDL), mở tệp schema hoặc nhập kết quả introspection GraphQL ở định dạng JSON. Chọn **Khám phá schema** để duyệt các kiểu và directive tùy chỉnh. Bạn có thể dùng schema đã lưu hoặc schema của API mà trình duyệt không truy cập được.

## Đi từ trường đến kiểu của trường

Chọn **Dùng mẫu** và mở query gốc. Tìm trường `book`, kiểm tra đối số bắt buộc `id: ID!`, rồi chọn `Book` để xem các trường có thể yêu cầu. Dấu `!` ở cuối biểu thị kiểu không cho phép null. Dấu ngoặc vuông như trong `[Book!]!` biểu thị danh sách; dấu chấm than cho biết danh sách và các phần tử của nó có thể là null hay không.

## Đọc JSON introspection

Mở kết quả introspection đã lưu từ ứng dụng GraphQL của bạn. Công cụ chấp nhận đối tượng JSON có `__schema` hoặc phản hồi có `data.__schema`. Phản hồi truy vấn GraphQL thông thường chứa dữ liệu, không phải thông tin schema. Hãy dùng chức năng xuất schema hoặc truy vấn introspection của ứng dụng để lấy tệp mô tả API.
