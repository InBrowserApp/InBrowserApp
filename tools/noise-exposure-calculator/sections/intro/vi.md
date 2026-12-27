## Phơi nhiễm tiếng ồn bao nhiêu thì đạt 100%?

Bốn giờ ở **85 dBA** chiếm **50%** liều hằng ngày được khuyến nghị. Một giờ ở **91 dBA** thêm **50%**. Tổng năm giờ đạt **100%**, tương đương **85 dBA trong tám giờ** theo quy tắc 3 dB của NIOSH.

Nhập mức âm thanh trọng số A đại diện và thời gian cho từng công việc liên tiếp. Với 90 phút, nhập 1 giờ 30 phút. Để trống ô thời gian không dùng. Thêm tối đa 20 khoảng, tổng không quá 24 giờ. Nếu các máy chạy cùng lúc, dùng mức tổng hợp tại vị trí người lao động trong khoảng đó. [Máy tính decibel](../decibel-calculator/) có thể cộng các nguồn độc lập phát đồng thời.

## Cách tính liều tiếng ồn hằng ngày

[Giới hạn phơi nhiễm khuyến nghị của NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) là 85 dBA trong tám giờ. Mỗi khi mức tăng 3 dB, thời gian tạo ra cùng liều giảm một nửa. Ví dụ, hai giờ ở 88 dBA có liều bằng bốn giờ ở 85 dBA.

Với mức L tính bằng dBA, thời gian tham chiếu tính bằng giờ là `T = 8 × 2^((85 − L) / 3)`. Chia thời gian từng khoảng theo giờ cho thời gian tham chiếu tương ứng rồi cộng các tỷ số để được D. Liều hằng ngày là `100 × D`%. Mức trung bình theo thời gian tám giờ tính bằng dBA là `85 + 3 × log₂(D)`. Chỉ kết quả hiển thị được làm tròn.

## Nên dùng số đo nào?

Dùng số đo tại vị trí tai bằng thiết bị đã hiệu chuẩn. [Cài đặt máy đo liều tiếng ồn của NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) quy định ngưỡng 80 dBA. Bỏ qua các khoảng ổn định dưới 80 dBA. Với tiếng ồn biến động, nhất là khi dao động qua ngưỡng này, hãy dùng máy đo liều cá nhân. Một lần đo tại chỗ có thể bỏ sót các khoảng ồn lớn.

Ước tính chỉ bao gồm các khoảng đã nhập. Nó không thể đánh giá tiếng ồn xung, tính đến độ vừa khít của thiết bị bảo vệ thính giác hoặc chứng nhận tuân thủ quy định nơi làm việc. Liều dưới 100% không đảm bảo tránh được mất thính lực. Các tiêu chuẩn khác có thể dùng ngưỡng hoặc hệ số trao đổi khác.
