## Cách tạo con trỏ Windows từ PNG

Chọn ảnh PNG có nền trong suốt. Bắt đầu với 32 × 32 pixel cho con trỏ tiêu chuẩn hoặc thử 48 hay 64 pixel cho thiết kế lớn hơn. Công cụ đặt toàn bộ ảnh vào giữa một hình vuông và thêm phần đệm trong suốt vào cạnh ngắn hơn. Nếu con trỏ trông quá nhỏ, hãy [cắt lề trống](../transparent-image-trimmer/) trước.

Chọn đầu mũi tên hoặc tâm dấu chữ thập trong bản xem trước phóng to. Di chuyển chuột vào vùng thử để kiểm tra vị trí, rồi tải tệp `.cur` tĩnh xuống. Ảnh vẫn nằm trong trình duyệt của bạn.

## Nên đặt điểm nhấp ở đâu?

Điểm nhấp (hotspot) là pixel duy nhất mà Windows dùng để xác định vị trí nhấp. Tọa độ bắt đầu từ (0, 0) ở góc trên bên trái. X tăng về bên phải và Y tăng xuống dưới. Ví dụ, nếu đầu mũi tên cách cạnh trái 4 pixel và cạnh trên 2 pixel, hãy đặt X là 4 và Y là 2. Với con trỏ 32 × 32, mỗi tọa độ chạy từ 0 đến 31.

## Cách dùng tệp CUR trong Windows

Lưu tệp ở vị trí cố định. Nhấn **Win + R**, nhập `main.cpl` và mở thẻ **Pointers**. Chọn một vai trò như **Normal Select**, chọn **Browse**, mở tệp CUR rồi nhấp **Apply**. Windows có thể thay đổi kích thước con trỏ theo cài đặt hiển thị và trợ năng.

Đổi tên tệp PNG hoặc ICO không tạo ra điểm nhấp. Hãy dùng [công cụ chuyển đổi ICO](../image-to-ico/) cho biểu tượng ứng dụng. Con trỏ động dùng định dạng khác là ANI.
