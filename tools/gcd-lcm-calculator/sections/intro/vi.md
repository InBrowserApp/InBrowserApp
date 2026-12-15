## Cách tìm ƯCLN và BCNN của nhiều số

Nhập từ hai số nguyên trở lên hoặc dán một cột từ bảng tính. Dấu cách, dấu phẩy và dấu xuống dòng dùng để tách các số, vì vậy hãy nhập `1200` cho số một nghìn hai trăm. Cả hai kết quả đều cập nhật khi bạn nhập. Mở **Các bước tính** để xem kết quả thay đổi thế nào khi thêm từng số.

Chọn **Dùng ví dụ** hoặc nhập `12, 18, 24`. Ước chung lớn nhất (ƯCLN) của ba số này là **6** và bội chung nhỏ nhất (BCNN) là **72**. Trong tài liệu tiếng Anh, ƯCLN còn được viết tắt là GCD, GCF hoặc HCF.

## Khi nào dùng ƯCLN và khi nào dùng BCNN?

**Chia thành các nhóm giống nhau.** Bạn có 12 chiếc bút chì, 18 nhãn dán và 24 tấm thẻ. Bạn có thể chia hết số đồ này vào nhiều nhất 6 túi sao cho mỗi túi có số lượng từng loại như nhau. Mỗi túi có 2 chiếc bút chì, 3 nhãn dán và 4 tấm thẻ. ƯCLN là số lớn nhất trong các ước chung của 12, 18 và 24.

**Tìm lần trùng lịch tiếp theo.** Ba tuyến xe buýt cùng xuất phát một lúc. Tuyến thứ nhất cứ 12 phút có một chuyến, tuyến thứ hai 18 phút và tuyến thứ ba 24 phút. Lần tiếp theo cả ba tuyến cùng có xe xuất phát là 72 phút sau. Với các số nguyên dương, BCNN là số nguyên dương nhỏ nhất chia hết cho tất cả các số đó. BCNN của các mẫu số cũng là mẫu số chung nhỏ nhất khi quy đồng các phân số như `1/12`, `1/18` và `1/24`. Với [Máy tính phân số](/vi/tools/fraction-calculator/), bạn có thể cộng hai phân số mỗi lần hoặc rút gọn kết quả.

## Các bước tính ƯCLN và BCNN

Thuật toán Euclid dùng số dư của phép chia để tìm ƯCLN. Với 18 và 12, ta có `18 = 1 × 12 + 6`, tiếp theo là `12 = 2 × 6 + 0`. Số dư cuối cùng khác 0 là 6. Để tìm BCNN, lấy một số chia cho 6 rồi nhân thương với số còn lại. Ta được `12 ÷ 6 × 18 = 36`.

Khi thêm số tiếp theo, hãy tính riêng ƯCLN và BCNN. ƯCLN của 6 và 24 vẫn là 6. Để tìm BCNN của **36** và **24**, ta dùng ƯCLN của chính hai số này là 12. Vậy `36 ÷ 12 × 24 = 72`.

## Nếu có số âm hoặc số 0 thì sao?

Công cụ dùng giá trị tuyệt đối của từng số nên với `-12, 18`, ƯCLN là 6 và BCNN là 36. Nếu có ít nhất một số 0 thì BCNN bằng 0. ƯCLN của 0 và 18 là 18. Nếu tất cả các số đều bằng 0, công cụ quy ước cả hai kết quả đều bằng 0. Các phép tính trên số nguyên giữ kết quả chính xác ngay cả với số lớn. Bản sao chứa đầy đủ các chữ số của kết quả.
