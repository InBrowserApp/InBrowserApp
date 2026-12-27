## Chuyển đổi định dạng địa chỉ MAC

Dán mỗi địa chỉ MAC 48 bit trên một dòng. Các dòng có thể dùng những định dạng khác nhau. Chọn định dạng đầu ra và chuyển sang chữ thường nếu cần. Sao chép cột đã định dạng vào bảng tính hoặc tải xuống tệp văn bản. Danh sách được giữ trong trình duyệt của bạn.

Ví dụ, bản xuất kiểm kê Windows có thể hiển thị `00-00-5E-00-53-AB`, trong khi bộ chuyển mạch Cisco hiển thị cùng địa chỉ đó là `0000.5e00.53ab`. Để so sánh hai danh sách, hãy đưa chúng về cùng định dạng rồi dùng [công cụ so sánh danh sách](../list-comparer/).

## Bốn cách viết cùng một địa chỉ

- **Dấu hai chấm** phân cách sáu byte, ví dụ `00:00:5E:00:53:AB`.
- **Dấu gạch nối** cũng phân cách các byte, ví dụ `00-00-5E-00-53-AB`.
- **Dấu chấm Cisco** phân cách ba nhóm, mỗi nhóm bốn chữ số, ví dụ `0000.5E00.53AB`.
- **Thập lục phân không có dấu phân cách** dùng cả 12 chữ số, ví dụ `00005E0053AB`.

Thay đổi dấu phân cách hoặc kiểu chữ hoa, chữ thường không làm thay đổi 48 bit. Các số 0 ở đầu, mục trùng lặp và thứ tự các dòng không trống đều được giữ nguyên. Hãy định dạng ô bảng tính là văn bản trước khi dán để tránh tự động chuyển đổi số.

## Vì sao một dòng không hợp lệ?

Dùng các chữ số `0–9` và chữ cái `A–F` hoặc `a–f`. Kiểm tra số 0 bị thiếu, dấu phân cách bị trộn hoặc cột thừa. Tiền tố nhà sản xuất hoặc mã định danh 64 bit không phải là địa chỉ 48 bit đầy đủ. Chọn dòng không hợp lệ đầu tiên để sửa trước khi xuất. Mỗi lần có thể nhập tối đa 5.000 địa chỉ và 100.000 ký tự.

Công cụ chỉ kiểm tra cú pháp, không xác minh quyền sở hữu thiết bị hay thay đổi cài đặt mạng. Để kiểm tra tiền tố đã đăng ký, hãy dùng [tra cứu địa chỉ MAC](../mac-address-lookup/).
