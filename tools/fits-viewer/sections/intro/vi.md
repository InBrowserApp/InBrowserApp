## Mở ảnh FITS

Chọn **Mở tệp FITS** hoặc thả tệp `.fits`, `.fit` hay `.fts` vào trình xem. FITS là định dạng chuẩn để lưu dữ liệu quan sát thiên văn. Một tệp có thể chứa nhiều đơn vị tiêu đề/dữ liệu (HDU), chẳng hạn ảnh khoa học, ảnh độ bất định hoặc bảng. Chọn **Dùng thử ví dụ** để mở dữ liệu quan sát từ Kính viễn vọng Không gian Hubble. Tệp của bạn được giữ trong trình duyệt. [Mẫu Hubble NICMOS từ NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Điều chỉnh dải thang xám

**Dải tự động** ước tính điểm đen và điểm trắng từ phân vị thứ 1 và 99 của các pixel được hiển thị. Để dùng dải rộng hơn, chọn **Toàn dải**. Tự nhập **Điểm đen** và **Điểm trắng** để làm rõ chi tiết trong dải hẹp hơn. Các giá trị này dùng thang pixel do `BSCALE` và `BZERO` xác định, nếu có. **Tuyến tính** cho mức thay đổi độ sáng bằng nhau khi giá trị pixel thay đổi bằng nhau. **Asinh** dành nhiều khoảng hơn cho cấu trúc mờ trong khi nén các giá trị sáng hơn.

## Kiểm tra tiêu đề FITS hoặc khối ảnh

Chọn **HDU** để chuyển giữa dữ liệu chính và các phần mở rộng. Mở **Tiêu đề FITS** để tìm thông tin quan sát và siêu dữ liệu như `OBJECT`, `EXPTIME`, `BUNIT` hoặc các từ khóa WCS. Dùng **Mặt phẳng ảnh** để duyệt qua khối ba chiều. Bản xem trước hỗ trợ dữ liệu ảnh FITS hai và ba chiều không nén. Ảnh lớn được lấy mẫu để vừa khung xem trước. Có thể kiểm tra HDU dạng bảng và HDU nén theo ô qua tiêu đề của chúng. [Tiêu chuẩn định dạng FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
