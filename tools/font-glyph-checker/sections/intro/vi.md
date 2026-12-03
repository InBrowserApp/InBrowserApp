## Kiểm tra phông chữ với văn bản sẽ sử dụng

Tìm chữ Hán, kana tiếng Nhật, dấu phụ và ký hiệu còn thiếu trước khi duyệt bản in thử hoặc phát hành phông chữ web. Mở một tệp TTF, OTF, WOFF hoặc WOFF2 rồi dán văn bản cuối cùng. Công cụ đọc phông chữ và văn bản ngay trong trình duyệt.

## Tìm và sao chép các ký tự bị thiếu

Dùng **Chọn tệp phông chữ** để mở đúng tệp phông sẽ được dùng, chẳng hạn tệp WOFF2 đã rút gọn dùng trên trang web. Dán nội dung vào **Văn bản cần kiểm tra** hoặc chọn **Chèn văn bản mẫu** để thử nhiều hệ chữ và ký hiệu cùng lúc.

Kết quả liệt kê mỗi ký tự bị thiếu một lần, kèm điểm mã Unicode và số lần xuất hiện. Dùng **Sao chép ký tự bị thiếu** để kiểm tra một phông chữ khác hoặc gửi danh sách cho người thiết kế. Ví dụ, nếu `漢` xuất hiện hai lần và phông chữ không có ánh xạ cho ký tự này, kết quả sẽ hiển thị `U+6F22` với số lần xuất hiện là hai.

## Hiểu phạm vi hỗ trợ ký tự và phông chữ dự phòng

Công cụ tra các điểm mã Unicode trong bảng ánh xạ ký tự của phông đã chọn. Khoảng trắng, ký tự điều khiển và các ký tự mặc định được bỏ qua như ký tự chọn biến thể sẽ không được kiểm tra. Nếu dấu phụ kết hợp xuất hiện riêng trong văn bản, công cụ sẽ kiểm tra điểm mã riêng của dấu đó.

Trình duyệt hoặc trình soạn thảo có thể dùng phông chữ dự phòng để hiển thị một ký tự bị thiếu. Hãy dùng báo cáo để phát hiện các ký tự đó rồi xem bản in thử hoặc bản xem trước trong bố cục thực tế để kiểm tra chữ ghép, chuỗi emoji, biến thể ký tự và các hiệu ứng tạo hình chữ khác.
