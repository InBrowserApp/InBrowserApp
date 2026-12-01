## Cách kiểm tra Dockerfile

Dán Dockerfile hoặc chọn **Mở tệp**, rồi chọn **Kiểm tra Dockerfile**. Chọn một kết quả để chuyển đến dòng và cột tương ứng. **Tải mẫu** cung cấp một Dockerfile có lỗi và cảnh báo để bạn thử quy trình. Quá trình kiểm tra chạy trong trình duyệt.

## Hiểu lỗi và cảnh báo

Lỗi đánh dấu các vấn đề như thiếu chỉ thị `FROM`, chỉ thị không được nhận diện hoặc đối số không hợp lệ. Ví dụ, `COPY` cần nguồn và đích. Cảnh báo bao gồm các chỉ thị không còn được khuyến nghị như `MAINTAINER` và chỉ thị lặp lại như `CMD`. Giữ lại `CMD` phù hợp cho mỗi giai đoạn và dùng `LABEL` cho siêu dữ liệu image. Cảnh báo về tùy chọn nhắc bạn kiểm tra phiên bản cú pháp Dockerfile nào hỗ trợ tùy chọn đó. Kết quả gồm chẩn đoán gốc của bộ phân tích cùng lời giải thích đã dịch.

## Kiểm tra Dockerfile nhiều giai đoạn

Mỗi `FROM` bắt đầu một giai đoạn build. Khi dùng `AS`, hãy đặt tên riêng cho từng giai đoạn để tham chiếu như `COPY --from=build` có thể xác định đúng giai đoạn. Công cụ kiểm tra các chỉ thị và đối số trong văn bản được gửi. Docker cũng có thể phân giải các build context có tên, image cơ sở và tệp được những chỉ thị đó tham chiếu. [Tài liệu tham khảo Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Kiểm tra dự án bằng Docker

Chạy `docker build --check .` từ thư mục dự án để chạy các bước kiểm tra của BuildKit với build context và phiên bản cú pháp Dockerfile mà dự án sử dụng. Nếu Dockerfile có tên khác, dùng `docker build --check -f Dockerfile.dev .`. Cách này có thể phát hiện các vấn đề phụ thuộc vào context, chẳng hạn tệp nguồn bị `.dockerignore` loại trừ. [Kiểm tra build của Docker](https://docs.docker.com/build/checks/)
