## Xác thực tài liệu XML theo XSD

Dán XML và tệp định nghĩa XML Schema (XSD) chính hoặc mở các tệp UTF-8 từ thiết bị. Chọn **Xác thực XML** để kiểm tra các phần tử, thuộc tính, kiểu dữ liệu và không gian tên có phù hợp với schema hay không. Quá trình xác thực diễn ra trong trình duyệt.

## Đọc lỗi xác thực

Kết quả phân biệt tài liệu XML sai cú pháp, schema không tải được và tài liệu vi phạm quy tắc của schema. Dùng số dòng và đường dẫn XML nếu có để tìm phần tử liên quan. Mở ví dụ rồi đổi `49.50` thành `unknown` để xem điều gì xảy ra khi schema yêu cầu một số thập phân.

## Dùng lệnh include và import

Công cụ hỗ trợ XSD 1.0. Nếu schema chính tham chiếu tệp khác qua `xs:include` hoặc `xs:import`, hãy mở mục **Schema được nhúng hoặc nhập** và thêm các tệp được tham chiếu. Dùng tên tệp tương đối trong cùng thư mục, chẳng hạn `types.xsd`. Công cụ tìm các tham chiếu trong những tệp bạn cung cấp.
