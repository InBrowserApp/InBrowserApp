## Khi nào dùng kiểm định Friedman

Dùng kiểm định Friedman khi cùng một nhóm người đánh giá từ ba thiết kế trở lên hoặc khi đo cùng các đối tượng trong nhiều điều kiện. Kết quả có thể là điểm đánh giá có thứ tự hoặc số đo. Các hàng phải độc lập với nhau. Theo giả thuyết không, các nhãn điều kiện có thể hoán đổi trong từng hàng.

Dán một vùng hình chữ nhật từ bảng tính. Giữ cùng thứ tự điều kiện cho mọi đối tượng. Bỏ tiêu đề và cột ID, dùng dấu phân cách thập phân tại địa phương và kiểm tra các số đo thiếu trong dữ liệu gốc. Số không cũng được tính là một số đo. Máy tính chạy trên thiết bị và yêu cầu các hàng đầy đủ.

## Ví dụ với các điểm bằng nhau

Tải ví dụ để so sánh ba thiết kế được 12 người đánh giá. Người đầu tiên cho điểm 2, 4 và 4. Điểm thấp nhất có hạng 1. Hai điểm bằng nhau chia sẻ hạng 2 và 3 nên mỗi điểm có hạng 2.5. Sau khi xếp hạng riêng từng hàng, các hạng trung bình là 1.125, 2.083 và 2.792.

Thống kê đã hiệu chỉnh hạng bằng nhau là Q ≈ 17.522 với 2 bậc tự do. Giá trị p xấp xỉ là 0.000157 và W của Kendall khoảng 0.730. Thiết kế thứ ba có xu hướng được đánh giá cao hơn. Chỉ kiểm định tổng thể không cho biết cặp nào khác biệt.

## Đọc kết quả

- Q đo mức độ các tổng hạng lệch khỏi trạng thái bằng nhau. Giá trị p xấp xỉ lấy từ đuôi trên của phân phối chi bình phương có số bậc tự do ít hơn số điều kiện một đơn vị.
- W của Kendall bằng Q chia cho tích của số hàng và bậc tự do. Giá trị nằm trong khoảng từ 0 khi các tổng hạng bằng nhau đến 1 khi thứ tự hoàn toàn nhất quán. Nếu mọi giá trị trong từng hàng đều bằng nhau thì không có thứ tự để kiểm định.
- Khi có ít hàng, ít điều kiện hoặc nhiều giá trị bằng nhau, hãy kiểm tra phép xấp xỉ bằng kiểm định hoán vị, xáo trộn nhãn trong từng hàng. Cảnh báo dựa trên [hướng dẫn về cỡ mẫu của SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Với hai điều kiện ghép cặp, hãy cân nhắc [kiểm định dấu hạng Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Với nhiều phép so sánh tiếp theo, điều chỉnh kiểm định bội bằng phương pháp như Holm. Với các nhóm độc lập, dùng [kiểm định Kruskal–Wallis](../kruskal-wallis-test-calculator/).
