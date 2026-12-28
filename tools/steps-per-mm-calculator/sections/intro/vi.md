## Cần bao nhiêu xung bước để di chuyển trục 1 mm?

Dùng số bước nguyên của động cơ, cài đặt vi bước của trình điều khiển và quãng đường bàn trượt đi được trong một vòng quay động cơ. Chia số xung mỗi vòng cho quãng đường đó để được **số bước trên mỗi milimét**.

Động cơ 1,8° cần `360 / 1.8 = 200` bước nguyên mỗi vòng. Ở chế độ vi bước 1/16, bộ điều khiển gửi `200 × 16 = 3200` xung mỗi vòng. Hãy dùng mức chia được cấu hình cho đầu vào bước của trình điều khiển. Nội suy nội bộ lên độ phân giải cao hơn không làm thay đổi số xung này.

## Đai răng và vít me

Với trục đai, nhân khoảng cách giữa các răng đai với số răng của **puli dẫn động**. Với bước đai 2 mm và 20 răng, một vòng quay đưa đai đi 40 mm. Giá trị cài đặt là `3200 / 40 = 80` bước/mm. Một xung tương ứng quãng đường danh nghĩa 0,0125 mm, tức 12,5 µm.

Với trục vít, nhập trực tiếp **bước tiến** nếu thông số cho biết quãng đường mỗi vòng. Nếu không, nhân bước ren với số đầu mối. Bước ren là khoảng cách theo phương trục giữa các vòng ren kề nhau. Đếm các điểm bắt đầu ren độc lập ở đầu vít. Bước ren 2 mm với bốn đầu mối cho `2 × 4 = 8 mm` mỗi vòng và `3200 / 8 = 400` bước/mm. Nếu dùng 2 mm làm bước tiến, giá trị cài đặt sẽ cao gấp bốn lần.

## Nhập giá trị nào vào bộ điều khiển?

Marlin và GRBL dùng số bước trên mỗi milimét cho trục tuyến tính. Klipper dùng `rotation_distance` tính bằng milimét, còn số bước động cơ và vi bước được cấu hình riêng. Trong các ví dụ trên, khoảng cách này là 40 cho đai và 8 cho vít. Thay đổi cài đặt vi bước làm thay đổi số xung nhưng không thay đổi quãng đường cơ khí mỗi vòng.

Các phép tính này giả định puli hoặc vít được nối trực tiếp và bàn trượt đi được cùng quãng đường với đai hoặc đai ốc. Bộ giảm tốc và hệ thống puli động cần dùng tỷ số truyền thực tế. Độ rơ, biến dạng và tải động cơ có thể giới hạn độ chính xác định vị. Hãy kiểm tra cài đặt bằng một chuyển động ngắn và chậm khi trục có đủ không gian. Để hiệu chỉnh theo lượng sợi đã đo, hãy dùng [công cụ tính hiệu chỉnh bộ đùn](/vi/tools/extruder-calibration-calculator/).
