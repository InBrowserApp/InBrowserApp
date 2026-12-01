## Kiểm tra khả năng phát và ghi trên trình duyệt này

Chọn **Video** hoặc **Âm thanh** để so sánh các định dạng phổ biến. Mỗi hàng hiển thị chính xác loại MIME được dùng để kiểm tra. Cột **Phát** cho biết trình phát phương tiện HTML của trình duyệt báo có thể phát tổ hợp đó hay không. Cột **Ghi** cho biết MediaRecorder báo có hỗ trợ tổ hợp đó làm định dạng đầu ra hay không. Công cụ kiểm tra trình duyệt trên thiết bị này mà không tải video, mở tệp hay yêu cầu quyền truy cập máy ảnh hoặc micrô.

Ví dụ, một trình duyệt có thể phát âm thanh MP3 và ghi ở định dạng WebM với Opus. Nếu đang chọn định dạng cho tính năng ghi trên web, hãy so sánh cột **Ghi** trên các trình duyệt cần hỗ trợ. Nếu không mở được tệp, hãy xem cột **Phát** trước.

## Kiểm tra một vùng chứa và codec cụ thể

Một vùng chứa như MP4 hoặc WebM có thể chứa nhiều luồng video và âm thanh khác nhau. Tham số tùy chọn `codecs` mô tả các luồng này chính xác hơn phần mở rộng tệp. Để kiểm tra WebM có video VP9 và âm thanh Opus, nhập `video/webm; codecs="vp9,opus"` trong mục **Kiểm tra một loại MIME** rồi chọn **Kiểm tra**. Để xác định các luồng trong một tệp có sẵn, dùng [Trình xem thông tin đa phương tiện](../media-info-viewer/).

## Đọc kết quả

- **Có lẽ hỗ trợ** nghĩa là trình duyệt dự kiến phát được loại đã chỉ định. **Chưa rõ** nghĩa là trình duyệt cần thêm thông tin, thường là về các luồng hoặc cấu hình codec.
- **Hỗ trợ** trong cột **Ghi** nghĩa là MediaRecorder báo có thể tạo đầu ra ở định dạng đã chỉ định. **Thiếu API** nghĩa là trình duyệt không cung cấp chức năng kiểm tra định dạng ghi.
- **Không hỗ trợ** nghĩa là trình duyệt báo không hỗ trợ loại MIME được yêu cầu trong cột đó. Khi nhập loại tùy chỉnh, hãy kiểm tra cách viết và danh sách codec.

Báo cáo của trình duyệt áp dụng cho loại được hiển thị. Phép kiểm tra khả năng ghi có thể nhận diện codec mà không kiểm tra hết các chi tiết về cấu hình hoặc cấp độ của codec đó. Cấu hình cụ thể của codec, độ phân giải, độ sâu bit, hệ điều hành và phần cứng có thể ảnh hưởng đến việc phát hoặc ghi thực tế. Nếu tệp thuộc loại được hỗ trợ mà vẫn không hoạt động, hãy kiểm tra các luồng trong tệp và thử phát trên trình duyệt và thiết bị đích.
