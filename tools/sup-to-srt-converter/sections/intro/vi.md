## Dùng OCR để chuyển SUP hoặc PGS từ Blu-ray sang SRT

1. Mở tệp `.sup` hoặc `.pgs` đã được xuất riêng từ một luồng phụ đề Blu-ray. Công cụ đọc ảnh và các mốc thời gian trong tệp ngay trên thiết bị của bạn.
2. Chọn ngôn ngữ xuất hiện trong ảnh rồi chọn **Nhận dạng văn bản**. Trình duyệt tải bộ nhận dạng OCR và dữ liệu ngôn ngữ, sau đó xử lý ảnh ngay trên thiết bị.
3. Dùng **Trước**, **Tiếp theo** hoặc **Chuyển đến đoạn phụ đề** để xem từng ảnh và sửa văn bản. Chọn **Tải SRT xuống** để lưu phụ đề đã kiểm tra cùng các mốc thời gian gốc.

## Vì sao phụ đề PGS cần nhận dạng văn bản?

PGS lưu mỗi đoạn phụ đề dưới dạng ảnh bitmap. Bạn thấy chữ trên ảnh, còn OCR đọc các ký tự từ từng ảnh để đưa vào tệp SRT. Hãy rà soát chính tả, dấu câu và ngắt dòng, nhất là ở chữ cách điệu, biển hiệu và phần ghi công. Bạn có thể tự nhập những đoạn OCR bỏ sót. Khi chạy lại, OCR điền các đoạn còn trống và giữ nguyên văn bản đã có.

## Thời gian hiển thị của phụ đề được xử lý thế nào?

Công cụ lấy thời điểm hiện và ẩn phụ đề từ tệp nguồn rồi ghi vào SRT với độ chính xác đến mili giây. Ví dụ, nếu ảnh hiển thị từ `00:00:01,023` đến `00:00:03,017`, tệp SRT xuất ra sẽ giữ nguyên khoảng thời gian đó. Một đoạn chỉ được xuất khi có cả văn bản và thời điểm kết thúc. SRT lưu văn bản và các mốc thời gian. Vị trí ảnh, màu sắc và kiểu chữ bị lược bỏ khi xuất.
