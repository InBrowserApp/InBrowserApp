## Cách xác minh chữ ký tệp PGP hoặc GPG

Chọn tệp đã tải xuống, sau đó chọn **Chữ ký tách rời** tương ứng. Tên tệp chữ ký thường kết thúc bằng `.asc`, `.sig` hoặc `.gpg`. Trong **Khóa công khai**, chọn tệp khóa công khai của nhà phát hành hoặc dán văn bản dạng ASCII armored. Chọn **Xác minh chữ ký**. Trình duyệt xử lý cả ba dữ liệu đầu vào cục bộ.

## Tìm chữ ký tương ứng với tệp

Chữ ký tách rời là một tệp OpenPGP riêng, chẳng hạn `release.tar.gz.asc` bên cạnh `release.tar.gz`. Chọn cả hai tệp cùng bản phát hành và nền tảng. Ví dụ, lệnh GnuPG tương ứng là `gpg --verify release.tar.gz.asc release.tar.gz`. Chữ ký chế độ văn bản chuẩn hóa ký tự kết thúc dòng khi xác minh. Hãy dùng tệp tải xuống gốc như được cung cấp.

## Kiểm tra người ký và dấu vân tay khóa công khai

Chữ ký hợp lệ khớp với tệp và một khóa công khai đã cung cấp. So sánh dấu vân tay khóa công khai với dấu được công bố qua nguồn bạn tin cậy. Nếu không có khóa công khai phù hợp, hãy lấy khóa đã dùng để ký bản phát hành đó. Nếu xác minh thất bại với khóa dự kiến, hãy kiểm tra xem tệp tải xuống và chữ ký tách rời có tương ứng không.
