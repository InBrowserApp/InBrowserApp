## Cách trích xuất dữ liệu từ ảnh biểu đồ

Dùng công cụ Số hóa biểu đồ khi bài báo khoa học chỉ có biểu đồ X–Y mà không cung cấp dữ liệu gốc. Công cụ ước tính giá trị X và Y của các điểm bạn chọn trên biểu đồ đường hoặc biểu đồ phân tán để tái tạo hình, so sánh kết quả hoặc kiểm tra mô hình.

1. Mở ảnh chụp màn hình hoặc tệp ảnh chỉ chứa một biểu đồ có nhãn trục dễ đọc. Nếu hình nằm trong tệp PDF, hãy chụp màn hình sao cho thấy cả hai trục.
2. Chọn thang tuyến tính hoặc logarit cho từng trục. Đánh dấu X1 và X2 trên trục ngang, Y1 và Y2 trên trục dọc, rồi nhập giá trị ghi ở mỗi vạch chia. Chọn các vạch cách xa nhau để tăng độ chính xác.
3. Chọn **Bắt đầu lấy điểm**. Nhấp vào tâm điểm trên biểu đồ phân tán hoặc lấy các điểm dọc theo đường biểu diễn với khoảng cách phù hợp. Phóng to những vùng có nhiều điểm và xóa các điểm chọn nhầm khỏi bảng.
4. Chọn **Tải CSV**. Tệp gồm hai cột `x` và `y` theo thứ tự lấy điểm. Khi sử dụng lại dữ liệu, hãy ghi rõ đơn vị của các trục và hình nguồn.

## Cách nhận biết trục logarit

Nếu các giá trị 0, 10, 20 và 30 cách đều nhau thì trục dùng thang tuyến tính. Nếu các giá trị 1, 10, 100 và 1000 cách đều nhau thì trục dùng thang logarit. Khi hiệu chuẩn, hãy nhập đúng giá trị ghi trên trục, chẳng hạn 100. Trên trục logarit, điểm nằm chính giữa vạch 10 và 100 có giá trị xấp xỉ 31,6. Bạn có thể kết hợp hai thang đo, chẳng hạn dùng trục X tuyến tính và trục Y logarit.

## Những yếu tố nào ảnh hưởng đến độ chính xác của các điểm đã số hóa?

Dùng ảnh sắc nét và đặt dấu hiệu chuẩn vào tâm các vạch chia cách xa nhau. Sau khi hiệu chuẩn, hãy thử chọn một giao điểm lưới có giá trị đã biết để kiểm tra, rồi xóa điểm đó trước khi xuất. Nếu các đường hoặc dấu điểm chồng lên nhau, hãy xuất một tệp CSV riêng cho mỗi chuỗi dữ liệu. Tọa độ thu được là giá trị ước tính từ hình. Mức độ gần với số đo gốc phụ thuộc vào độ phân giải của ảnh, độ dày nét và vị trí bạn nhấp.
