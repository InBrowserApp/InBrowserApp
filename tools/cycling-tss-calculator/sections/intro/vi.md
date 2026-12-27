## Cách tính TSS đạp xe

Nhập công suất ngưỡng chức năng (FTP) tại ngày đạp xe và công suất chuẩn hóa (NP) do máy tính xe đạp hoặc ứng dụng tập luyện báo cáo. Dùng thời gian bộ đếm hoạt động chạy, không tính thời gian tạm dừng. Bạn có thể nhập 90 phút hoặc 1 giờ 30 phút. Ô thời gian để trống được tính là 0.

Để nhập chuyến đi, mở một hoạt động FIT có một phiên đạp xe. Công cụ đọc các trường `normalized_power` và `total_timer_time` đã ghi; bạn nhập FTP riêng. Một số thiết bị ghi mẫu công suất nhưng không lưu NP. Công cụ không dựng lại NP từ các mẫu đó hay thay bằng công suất trung bình.

## Điểm căng thẳng tập luyện và hệ số cường độ

Hệ số cường độ (IF) bằng công suất chuẩn hóa chia cho FTP. Lấy thời gian đạp xe tính bằng giờ nhân với bình phương IF rồi nhân với 100 để có điểm căng thẳng tập luyện (TSS) dựa trên công suất.

Với chuyến đi 90 phút, NP 200 W và FTP 250 W, IF là `200 ÷ 250 = 0,8`. Chuyến đi đạt `1,5 × 0,8² × 100 = 96` TSS, tức 64 điểm mỗi giờ. Một giờ ở FTP cho 100 TSS. Nỗ lực ngắn và mạnh có thể có IF lớn hơn 1. Phép tính dùng tỷ lệ chưa làm tròn.

## Vì sao điểm có thể khác ứng dụng tập luyện?

Công suất chuẩn hóa đặt trọng số cao hơn cho các nỗ lực mạnh so với trung bình đơn giản. Chênh lệch có thể lớn khi leo dốc hoặc tập ngắt quãng. Hãy kiểm tra FTP áp dụng vào ngày đạp, cách xử lý thời gian tạm dừng và việc ứng dụng có tính lại NP hay không. Điểm dựa trên nhịp tim và chạy bộ dùng phương pháp khác. Hai chuyến cùng TSS vẫn có thể có kiểu cường độ rất khác nhau.

Xem [công thức TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Dùng [công cụ tính vùng công suất đạp xe](/vi/tools/cycling-power-zone-calculator/) để chuyển FTP thành các vùng tập, hoặc [xuất mẫu FIT sang CSV](/vi/tools/fit-to-csv-converter/) để xem watt đã ghi.
