## Mã vạch GS1 chứa những gì

Mã vạch GS1 có thể chứa nhiều giá trị trong một lần quét. Mỗi số phân định ứng dụng GS1 (AI) cho biết ý nghĩa của dữ liệu theo sau. Trong `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, AI (01) là GTIN, (17) là ngày hết hạn theo định dạng YYMMDD, (10) là số lô và (21) là số sê-ri. Kết quả giữ lại các số 0 ở đầu và hiển thị mỗi trường trên một dòng riêng.

## Dán dữ liệu từ máy quét hoặc GS1 Digital Link

Dán văn bản từ máy quét GS1-128, GS1 DataMatrix hoặc GS1 QR, hoặc dùng văn bản có dấu ngoặc in bên dưới mã vạch. Các URL GS1 Digital Link như `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` cũng có thể được phân tích trực tiếp trong trình duyệt. Dùng **Sao chép các trường** để lưu lại các giá trị đã giải mã ở dạng dễ đọc.

## Kiểm tra ranh giới trường và ngày tháng

Trong dữ liệu quét thô, dấu phân cách nhóm được đặt sau giá trị có độ dài thay đổi, chẳng hạn số lô, khi còn trường khác theo sau. Nếu máy quét bỏ mất dấu phân cách, hãy dùng văn bản có dấu ngoặc hoặc cấu hình máy quét để truyền dấu này. Trình phân tích cũng chấp nhận `{GS}` làm dấu phân cách nhóm có thể nhìn thấy trong dữ liệu đầu vào thô. Hãy so sánh AI (15), hạn sử dụng tốt nhất, với AI (17), ngày hết hạn, trong [tài liệu tham khảo về số phân định ứng dụng GS1](https://ref.gs1.org/ai/).
