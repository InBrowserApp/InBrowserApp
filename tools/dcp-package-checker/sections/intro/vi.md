## Kiểm tra thư mục DCP trước khi bàn giao hoặc nạp vào máy chủ chiếu

Dùng **Chọn thư mục DCP** để mở thư mục có `ASSETMAP` hoặc `ASSETMAP.xml`. Công cụ dựa vào AssetMap để đối chiếu mã định danh của tài nguyên với đường dẫn tệp, đọc danh sách đóng gói (PKL) và danh sách phát (CPL), rồi báo tệp thiếu hoặc sai kích thước. Việc đọc XML và kiểm tra kích thước tệp diễn ra ngay trên thiết bị của bạn.

Mở một bản chiếu trong danh sách để xem tên chương trình, thời lượng, số cuộn và ngôn ngữ của các rãnh âm thanh được khai báo trong CPL. Thời lượng được tính dựa trên tốc độ đơn vị biên tập (edit rate) và thời lượng có thể phát của mỗi cuộn. Nếu CPL bỏ trống thông tin ngôn ngữ âm thanh, công cụ sẽ hiện “Chưa khai báo”.

## Cách mở riêng tệp CPL XML

Chọn **Mở CPL XML** nếu bạn chỉ nhận được danh sách phát hoặc chỉ cần xem thông tin chương trình. Mở toàn bộ thư mục DCP để tra các tệp được tham chiếu và đối chiếu kích thước của chúng. Công cụ đọc được cả tệp kê khai SMPTE và Interop.

## Vì sao gói DCP bổ sung có thể báo thiếu tài nguyên?

Tệp phiên bản (Version File, VF) có thể tham chiếu đến tệp hình ảnh, âm thanh hoặc phụ đề trong phiên bản gốc (Original Version, OV). Nếu nhận được VF, hãy xác nhận VF cần OV nào rồi kiểm tra xem cả hai có sẵn để nạp vào máy chủ chiếu hay không. Nếu đây là gói bàn giao độc lập, hãy gửi đường dẫn hoặc mã định danh của tài nguyên bị thiếu để bên bàn giao gửi lại tệp tương ứng.

Công cụ đọc các tham chiếu trong tệp kê khai để kiểm tra các tệp tương ứng có đầy đủ và khớp với kích thước đã khai báo hay không. Việc xác minh mã băm, KDM và khả năng phát cần một công cụ kiểm định DCP đầy đủ hoặc thử nạp gói vào máy chủ chiếu.
