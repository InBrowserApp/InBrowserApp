## Cách so sánh hai tỷ lệ chuyển đổi

Dùng một hàng dữ liệu cho mỗi nhóm. Với thử nghiệm đăng ký, nhập số khách duy nhất được phân vào mỗi phiên bản và số người đăng ký. Dùng cùng khoảng quan sát và định nghĩa chuyển đổi cho hai nhóm; một khách đăng ký hai lần vẫn chỉ tính một lần.

Trong ví dụ, A có 100 trên 1000 khách chuyển đổi, B có 120 trên 1000, tương ứng 10% và 12%. Chênh lệch tuyệt đối là B trừ A, tăng 2 điểm phần trăm. Thay đổi tương đối lấy chênh lệch chia A, tăng 20%. Khi A bằng không, tỷ số không xác định nhưng vẫn tính được chênh lệch điểm.

## Khác biệt có ý nghĩa thống kê không?

Kiểm định z hai phía xem tỷ lệ khác nhau theo một trong hai hướng hay không. Với giả thuyết xác suất chuyển đổi bằng nhau, cộng số người chuyển đổi ở hai nhóm rồi chia tổng số khách để được r. Với kích thước nA và nB, sai số chuẩn là `√(r × (1 − r) × (1/nA + 1/nB))`. Chia chênh lệch tỷ lệ cho sai số này để được z.

Giá trị p là xác suất, theo giả thuyết đó, có thống kê kiểm định ít nhất cực đoan như vậy theo một trong hai hướng. Ví dụ cho khoảng 0,153, cao hơn ngưỡng 0,05. Dữ liệu chưa xác lập khác biệt, nhưng không chứng minh hai phiên bản tương đương. Một thay đổi có ý nghĩa thống kê cũng có thể quá nhỏ để triển khai.

## Khi nào dùng kiểm định này

Dùng các nhóm độc lập được phân ngẫu nhiên và một phép so sánh dự kiến trước. Liên tục kiểm tra rồi dừng ngay khi p dưới 0,05 làm tăng kết quả dương tính giả. Nhiều biến thể hoặc chỉ số cũng cần điều chỉnh.

Nhân kích thước mỗi nhóm lần lượt với tỷ lệ gộp r và 1−r để tính số chuyển đổi và không chuyển đổi kỳ vọng. Kiểm định z chỉ được thực hiện khi cả số quan sát và số kỳ vọng theo giả thuyết tỷ lệ bằng nhau đều ít nhất là 10 cho mỗi loại trong mỗi nhóm. Khi số liệu thưa, cân nhắc kiểm định chính xác Fisher. Để tìm hiểu xác suất đuôi chuẩn, xem [máy tính phân phối xác suất](/vi/tools/probability-distribution-calculator/).
