## Hai nhóm khác nhau bao nhiêu?

Cohen’s d biểu thị chênh lệch giữa hai trung bình theo đơn vị độ lệch chuẩn. Dùng chỉ số này để so sánh các nhóm độc lập được đo trên cùng thang đo, chẳng hạn hai lớp làm cùng một bài thi. Nhập cỡ mẫu, trung bình và độ lệch chuẩn mẫu của mỗi nhóm. Nếu bài báo chỉ nêu sai số chuẩn của trung bình, với mẫu ngẫu nhiên đơn, hãy nhân giá trị đó với căn bậc hai của cỡ mẫu để tính lại độ lệch chuẩn mẫu.

Giả sử 20 học sinh nhóm A đạt trung bình 85 điểm, 20 học sinh nhóm B đạt 80 điểm và cả hai độ lệch chuẩn mẫu đều là 10 điểm. Chênh lệch 5 điểm cho `d = (85 − 80) / 10 = 0.5` và Hedges’ g khoảng 0.4901. Đổi vị trí hai nhóm sẽ đảo dấu cả hai giá trị nhưng không đổi độ lớn. Khi điểm thấp hơn là tốt hơn, hiệu ứng dương chưa chắc là điều mong muốn.

## Cách tính Cohen’s d và Hedges’ g

Độ lệch chuẩn gộp là căn bậc hai của trung bình có trọng số của các phương sai mẫu. Trọng số của mỗi nhóm bằng cỡ mẫu trừ một. Máy tính lấy trung bình A trừ trung bình B rồi chia cho độ lệch chuẩn gộp. Nếu cả hai nhóm không có biến thiên thì không có thang đo để chia.

Với mẫu nhỏ, Cohen’s d có xu hướng đánh giá quá cao độ lớn hiệu ứng trong tổng thể. Hedges’ g nhân d với hệ số hiệu chỉnh `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, trong đó Γ là hàm gamma và `ν = nA + nB − 2`. Khi mẫu tăng, hai ước lượng sẽ gần nhau hơn.

## Chọn phép so sánh phù hợp

Thang đo gộp dễ diễn giải nhất khi các tổng thể có mức biến thiên tương tự. Đánh giá hiệu ứng dựa trên những chênh lệch có ý nghĩa trong lĩnh vực của bạn. Chỉ riêng kích thước hiệu ứng không xác định được ý nghĩa thống kê. Dùng [kiểm định t Welch](../two-sample-t-test-calculator/) để tính khoảng tin cậy và kiểm định chênh lệch trung bình.

Với dữ liệu quan sát thô, trước tiên hãy tính [độ lệch chuẩn mẫu](../standard-deviation-percentile-calculator/) cho từng nhóm. Với điểm trước và sau của cùng một người, dùng [kiểm định t ghép cặp](../paired-t-test-calculator/) để đánh giá thay đổi.
