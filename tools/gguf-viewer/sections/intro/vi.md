## Cách mở tệp GGUF trực tuyến

Chọn hoặc thả tệp `.gguf` trên thiết bị, hoặc thử ví dụ. Trình xem đọc phần đầu GGUF v2 và v3, rồi hiển thị kiến trúc, loại tệp và số phần tử tensor đã khai báo. Công cụ chỉ đọc từng phần nhỏ của tệp trong trình duyệt, nên bạn có thể kiểm tra mô hình mà không cần tải trọng số vào bộ nhớ.

## Kiểm tra lượng tử hóa và hình dạng tensor

Tìm theo tên trong thẻ Tensor. Mỗi hàng hiển thị các chiều theo thứ tự GGUF và loại GGML của tensor, chẳng hạn `F16`, `Q4_K` hoặc `Q8_0`. Loại tệp mô tả tổ hợp lượng tử hóa được mô hình khai báo. Từng tensor có thể dùng loại khác nhau. Với mô hình phân mảnh, mỗi tệp hiển thị các tensor và số phần tử của mảnh đó.

## Duyệt siêu dữ liệu GGUF

Dùng thẻ Siêu dữ liệu để tìm các khóa như `general.architecture`, độ dài ngữ cảnh hoặc thiết lập tokenizer. Các mảng siêu dữ liệu lớn, bao gồm từ vựng, hiển thị số phần tử và bản xem trước ngắn. Dùng bảng tensor và siêu dữ liệu để kiểm tra mô hình trước khi mở bằng môi trường chạy như llama.cpp hoặc Ollama.

[Đặc tả định dạng GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hướng dẫn GGUF của Hugging Face](https://huggingface.co/docs/hub/gguf)
