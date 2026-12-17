## Cách tính giá trị hiện tại ròng

Nhập số vốn bỏ ra hôm nay dưới dạng số dương. Nếu không có chi phí ban đầu, hãy nhập 0. Dán dòng tiền thuần theo thứ tự thời gian, mỗi kỳ một dòng. Các kỳ có độ dài bằng nhau và mọi khoản thu chi đều phát sinh vào cuối kỳ. Dùng số âm cho khoản chi. Nếu kỳ nào không có dòng tiền, hãy giữ dòng đó và nhập `0`. Dùng cùng một loại tiền tệ cho tất cả các khoản.

Tỷ lệ chiết khấu phải tương ứng với kỳ của dòng tiền. Dùng tỷ lệ năm cho dòng tiền hằng năm và tỷ lệ tháng cho dòng tiền hằng tháng. Ví dụ, nếu mỗi dòng tương ứng với một năm và tỷ lệ chiết khấu là 10% mỗi năm, hãy nhập `10`.

## Công thức NPV và ví dụ

Chia dòng tiền tương lai của từng kỳ cho `(1 + r)^t`, trong đó `r` là tỷ lệ chiết khấu mỗi kỳ viết dưới dạng số thập phân và `t` là số thứ tự của kỳ. Cộng các giá trị hiện tại rồi trừ vốn đầu tư ban đầu để tính NPV. Khoản tiền ở kỳ 0 không cần chiết khấu. Các số tiền hiển thị được làm tròn đến hai chữ số thập phân. Công cụ dùng các giá trị chưa làm tròn để tính tổng.

Giả sử hôm nay bạn chi 10.000 để mua thiết bị. Dòng tiền thuần vào cuối mỗi năm trong ba năm tới lần lượt là 3.000, 4.200 và 6.800. Với tỷ lệ chiết khấu 10% mỗi năm, tổng giá trị hiện tại của ba khoản này là 11.307,29. Trừ giá mua thiết bị, bạn được NPV là **1.307,29**. Công thức tương ứng trong Excel theo cú pháp tiếng Anh là `=NPV(10%,3000,4200,6800)-10000`. Hãy trừ vốn đầu tư ban đầu bên ngoài hàm NPV.

## Cách đọc kết quả

Với tỷ lệ chiết khấu đã chọn, NPV dương nghĩa là giá trị hiện tại của dòng tiền dự kiến lớn hơn vốn đầu tư ban đầu. NPV âm nghĩa là giá trị này thấp hơn số vốn bỏ ra. Hãy thử tăng tỷ lệ chiết khấu hoặc giảm các khoản thu dự kiến để xem kết quả thay đổi bao nhiêu khi điều chỉnh các giả định.

Nếu khoảng cách giữa các ngày thu chi không đều, hãy dùng hàm XNPV trong bảng tính. Để ước tính số dư sẽ tăng bao nhiêu khi bạn gửi tiền định kỳ, hãy dùng [Công cụ tính lãi kép](/vi/tools/compound-interest-calculator/).
