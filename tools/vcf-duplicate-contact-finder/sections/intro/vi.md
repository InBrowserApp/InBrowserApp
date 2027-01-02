## Tìm liên hệ trùng lặp trong tệp VCF

Xuất danh bạ từ ứng dụng danh bạ dưới dạng tệp vCard. Chọn tệp `.vcf` mã hóa UTF-8 ở trên để kiểm tra ngay trên thiết bị. Nếu muốn so sánh hai tệp đã xuất, trước tiên hãy dùng [công cụ gộp tệp VCF](../vcf-merger/) để tạo một tệp chung. Tắt tùy chọn loại bỏ các thẻ giống hệt nhau khi gộp nếu bạn muốn xem lại từng bản.

Mỗi nhóm hiển thị một số điện thoại hoặc địa chỉ email có trên ít nhất hai thẻ khác nhau. Hãy so sánh tên, tổ chức và thông tin liên lạc. Ví dụ, hai thẻ của cùng một người có thể có cùng email nhưng chỉ một thẻ có số di động. Chỉ loại thẻ cũ sau khi xác nhận thẻ đó không còn thông tin nào bạn cần.

## Thông tin nào được coi là trùng khớp?

- Địa chỉ email được so sánh không phân biệt chữ hoa và chữ thường. Dấu chấm và phần nhãn thêm bằng dấu cộng được giữ nguyên.
- Số điện thoại phải có ít nhất 7 chữ số. Công cụ bỏ qua khoảng trắng, dấu ngoặc đơn, dấu chấm và dấu gạch nối. Ví dụ, `+1 (202) 555-0142` khớp với `+12025550142`. Việc có hay không có dấu cộng ở đầu số ảnh hưởng đến kết quả. Công cụ không tự suy đoán mã quốc gia và bỏ qua các số có số máy lẻ hoặc chỉ dẫn quay số bổ sung.
- Công cụ cũng kiểm tra các email và số điện thoại phụ. Hai thẻ chỉ trùng tên sẽ không được xếp chung nhóm.

Các thành viên trong gia đình có thể dùng chung số điện thoại bàn và nhiều đồng nghiệp có thể dùng chung hộp thư. Trong những trường hợp này, hãy giữ lại cả hai thẻ. Một thẻ có thể xuất hiện trong nhiều nhóm. Số thứ tự của thẻ là vị trí trong tệp gốc. Khi bạn loại thẻ ở một nhóm, lựa chọn đó áp dụng cho tất cả các nhóm.

## Danh bạ gốc có thay đổi không?

Tệp gốc vẫn giữ nguyên. Ban đầu, tất cả liên hệ đều được giữ lại. Bản sao tải xuống chứa mọi thẻ bạn giữ theo thứ tự ban đầu, kể cả các liên hệ không trùng thông tin với thẻ nào khác. Ảnh và các trường tùy chỉnh vẫn đi kèm từng thẻ. Thông tin trên thẻ bị loại không được gộp vào các liên hệ khác. Hãy giữ một bản sao lưu và kiểm tra tệp mới trước khi nhập. Nếu danh bạ vẫn còn các liên hệ gốc, việc nhập tệp có thể tạo thêm liên hệ trùng lặp.

Để xem các trường chính trong bảng tính, hãy dùng [trình chuyển đổi vCard ↔ CSV](../vcard-csv-converter/).
