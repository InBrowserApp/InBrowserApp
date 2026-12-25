## Phiên bản này có đáp ứng yêu cầu của gói phụ thuộc trong npm không?

Nhập phạm vi phiên bản của một gói phụ thuộc (dependency hoặc peer dependency) trong `package.json`, bỏ dấu ngoặc kép ở hai đầu. Dán mỗi dòng một số phiên bản đầy đủ. Ví dụ, phạm vi `^1.2.3` chấp nhận `1.2.3` và `1.10.0` nhưng loại `2.0.0`. Trong ba phiên bản này, phiên bản cao nhất thỏa mãn điều kiện là `1.10.0`.

Công cụ dùng thư viện node-semver của npm ngay trong trình duyệt và chỉ kiểm tra các phiên bản bạn nhập, kể cả các bản dựng nội bộ. Công cụ không kết nối với kho gói npm hay dự đoán phiên bản sẽ được cài đặt theo tệp khóa (lockfile). Khi bạn sao chép các phiên bản thỏa mãn điều kiện, thứ tự nhập và siêu dữ liệu của bản dựng đều được giữ nguyên. Nếu hai phiên bản có cùng mức ưu tiên, công cụ chọn phiên bản xuất hiện trước.

## Cách đọc phạm vi dùng dấu mũ, dấu ngã và nhiều điều kiện

- **Dấu mũ** cho phép thay đổi các thành phần nằm bên phải thành phần đầu tiên khác 0. Ví dụ, `^0.2.3` chấp nhận `0.2.9` nhưng loại `0.3.0`.
- **Dấu ngã** cho phép cập nhật bản vá (patch) khi đã chỉ định số phiên bản phụ (minor). Phạm vi `~1.2.3` dừng trước `1.3.0`.
- **Dấu cách** kết hợp các điều kiện. Với phạm vi `>=1.2.0 <2.0.0`, phiên bản phải thỏa mãn cả hai phép so sánh. Dùng `||` nếu chỉ cần thỏa mãn một trong các điều kiện, chẳng hạn như `1.x || 3.x`.
- **Dấu gạch nối** xác định phạm vi bao gồm cả hai đầu mút khi bạn ghi đầy đủ hai số phiên bản, như trong `1.2.3 - 2.0.0`. Dùng `*` để kiểm tra tất cả các phiên bản ổn định.

## Vì sao một bản tiền phát hành bị loại?

npm thường bỏ qua các bản tiền phát hành (pre-release). Phạm vi `>=1.2.3-beta.1 <2.0.0` chấp nhận `1.2.3-beta.2` nhưng bỏ qua `1.3.0-beta.1` vì số phiên bản cơ sở khác nhau. Sau khi khai triển, cận trên như `<2.0.0-0` loại cả bản tiền phát hành sớm nhất của phiên bản chính (major) tiếp theo.

Siêu dữ liệu của bản dựng như `+build.7` không ảnh hưởng đến mức ưu tiên. Một thẻ như `latest` không phải là số phiên bản. Để xem tệp khai báo thông tin gói, hãy mở [Trình định dạng JSON](/vi/tools/json-formatter/). Để đối chiếu các gói phụ thuộc trong hai bảng kê thành phần phần mềm, hãy dùng công cụ [So sánh SBOM](/vi/tools/sbom-diff/).
