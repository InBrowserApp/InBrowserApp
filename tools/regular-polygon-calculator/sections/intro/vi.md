## Cách tính kích thước đa giác đều

Đa giác đều có các cạnh bằng nhau và các góc trong bằng nhau. Nhập số cạnh rồi chọn số đo đã biết. Nếu diện tích được tính bằng xentimét vuông, hãy chọn cm làm đơn vị độ dài. Để đo một khu vực có đường biên không đều trên bản đồ, hãy dùng [công cụ tính diện tích và chu vi đa giác](/vi/tools/polygon-area-perimeter-calculator/).

## Nên dùng bán kính nào?

Bán kính đường tròn nội tiếp r là độ dài đoạn thẳng nối tâm với trung điểm một cạnh và vuông góc với cạnh đó. Bán kính đường tròn ngoại tiếp R là khoảng cách từ tâm đến một đỉnh. Nếu tất cả các đỉnh của đa giác đều nằm trên cùng một đường tròn, hãy dùng [bán kính đường tròn đó](/vi/tools/circle-calculator/) làm R.

Nếu số cạnh là số chẵn, khoảng cách giữa hai cạnh đối diện là 2r và khoảng cách giữa hai đỉnh đối diện là 2R. Nếu số cạnh là số lẻ, đối diện mỗi đỉnh là một cạnh. Khoảng cách từ đỉnh qua tâm đến cạnh đối diện là R + r.

## Tính diện tích và chu vi từ độ dài một cạnh

Nối tâm với tất cả các đỉnh sẽ tạo thành n tam giác bằng nhau. Với độ dài cạnh s, chu vi là `P = n × s` và diện tích toàn hình là `A = P × r / 2`. Chia đôi một tam giác bằng đoạn thẳng nối tâm với trung điểm cạnh đáy, ta được `r = s / (2 tan(180° / n))` và `R = s / (2 sin(180° / n))`.

Một lục giác đều có cạnh dài 10 cm thì chu vi là 60 cm, bán kính nội tiếp khoảng 8,66 cm và bán kính ngoại tiếp là 10 cm. Diện tích xấp xỉ 259,81 cm².

## Làm khung phẳng thì chỉnh máy cưa bao nhiêu độ?

Khi đi dọc theo các cạnh, góc đổi hướng tại mỗi đỉnh chính là góc ngoài, bằng `360° / n`. Lấy 180° trừ góc ngoài để tìm góc trong. Để ghép hai thanh có góc cắt bằng nhau, lấy vị trí cắt ngang vuông góc với cạnh dài của thanh làm mốc 0° rồi xoay bàn cưa một góc bằng nửa góc ngoài. Với khung lục giác đều, góc trong là 120°, góc ngoài là 60° nên góc chỉnh máy cưa ở mỗi đầu thanh là 30°. Kiểm tra phạm vi điều chỉnh góc của máy cưa và cắt thử trên gỗ thừa để kiểm tra mối ghép trước khi cắt khung thật.
