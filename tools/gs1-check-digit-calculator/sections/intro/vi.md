## Tính số kiểm tra còn thiếu

Chọn định dạng của số hoàn chỉnh. Dán mỗi mã định danh trên một dòng, bao gồm các số 0 ở đầu. Ví dụ, chọn **GTIN-13 (EAN-13) / GLN** và nhập `400638133393`. Công cụ thêm `1` để tạo thành `4006381333931`. Bạn cũng có thể nhập số đầy đủ để kiểm tra chữ số cuối.

Một số gồm 12 chữ số có thể là UPC-A hoàn chỉnh hoặc 12 chữ số đầu của EAN-13. Định dạng được chọn quyết định thao tác. Với danh sách gồm nhiều định dạng, hãy kiểm tra riêng từng định dạng.

## Nên chọn định dạng GS1 nào?

- **GTIN-8 (EAN-8)** gồm 7 chữ số và một số kiểm tra. Mã UPC-E rút gọn tuân theo quy tắc khác.
- **GTIN-12 (UPC-A)** gồm 11 chữ số và một số kiểm tra.
- **GTIN-13 (EAN-13)** và **GLN** gồm 12 chữ số và một số kiểm tra. GLN xác định một bên hoặc địa điểm.
- **GTIN-14** gồm 13 chữ số và một số kiểm tra, thường dùng để xác định thùng sản phẩm.
- **SSCC** gồm 17 chữ số và một số kiểm tra để xác định đơn vị hậu cần như pallet. Bỏ mã phân định ứng dụng `(00)`.

## Cách tính số kiểm tra GS1

Bắt đầu từ chữ số ngoài cùng bên phải **trước** số kiểm tra, lần lượt nhân xen kẽ với 3 và 1 rồi cộng các tích. Với `400638133393`, tổng là 89. Cộng thêm 1 được 90, bội số tiếp theo của 10. Nếu tổng đã kết thúc bằng 0, số kiểm tra là 0.

Sai lệch có thể xuất phát từ bất kỳ vị trí nào. Hãy đối chiếu toàn bộ số với nguồn trước khi thay đổi. Số kiểm tra đúng không chứng minh GS1 đã cấp số đó hoặc số đó thuộc về một công ty cụ thể.

Khi dán kết quả vào bảng tính, hãy định dạng cột đích dưới dạng văn bản để giữ số 0 ở đầu và các số dài. Dùng [công cụ tạo mã vạch](/vi/tools/barcode-generator/) để vẽ mã vạch hoặc [công cụ phân tích mã vạch GS1](/vi/tools/gs1-barcode-parser/) để tách các trường từ dữ liệu quét.
