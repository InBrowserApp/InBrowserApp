## Mở kết cấu DDS hoặc KTX2

Chọn **Mở kết cấu** hoặc thả tệp `.dds` hay `.ktx2` vào trình xem. Thanh công cụ hiển thị kích thước gốc theo pixel và kiểu mã hóa kết cấu. Chọn **Dùng thử ví dụ** để xem một kết cấu có cả vùng trong suốt và bán trong suốt. Tệp của bạn được xử lý cục bộ trong trình duyệt.

## Kiểm tra màu và độ trong suốt

**Màu** hiển thị hình ảnh gốc với các vùng trong suốt trên nền bàn cờ, giúp dễ phát hiện nền hoặc các cạnh không mong muốn trên sprite trò chơi hay tài nguyên 3D. Chọn **Alpha** để xem riêng các giá trị độ mờ đục. Màu đen biểu thị pixel hoàn toàn trong suốt, màu trắng biểu thị pixel hoàn toàn không trong suốt và màu xám biểu thị độ mờ đục một phần. Kết cấu không có vùng trong suốt sẽ có màu trắng trong chế độ này.

## Có thể xem trước những định dạng DDS và KTX2 nào?

Trình xem hỗ trợ kết cấu DDS 2D tiêu chuẩn được mã hóa dưới dạng DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) hoặc BGRA8 không nén. Với KTX2, trình xem hỗ trợ Basis Universal ETC1S, Basis Universal UASTC và RGBA8. DDS (DirectDraw Surface) thường được dùng trong trò chơi. KTX2 (Khronos Texture 2) được dùng cho tài nguyên đồ họa, bao gồm kết cấu đi kèm mô hình glTF.

Bản xem trước hiển thị cấp ảnh có độ phân giải đầy đủ. Cubemap, mảng kết cấu, kết cấu thể tích và các kiểu mã hóa khác như DDS BC7 và KTX2 HDR không được hỗ trợ. Việc xem yêu cầu WebGL 2. Kết cấu DDS nén cũng yêu cầu trình duyệt hỗ trợ nén kết cấu S3TC.
