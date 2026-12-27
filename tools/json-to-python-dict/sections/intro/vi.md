## Chuyển JSON sang dict hoặc list Python

Dán đối tượng hoặc mảng JSON, hoặc mở tệp JSON UTF-8. Công cụ chạy cục bộ trong trình duyệt. Sao chép biểu thức vào notebook, dữ liệu kiểm thử hoặc tập lệnh. Khi tải xuống, tệp `data.py` được tạo với cùng giá trị gán cho biến `data`. Tệp chứa dữ liệu gốc, vì vậy hãy kiểm tra nội dung trước khi chia sẻ.

Ví dụ, `{"id":"007","active":true,"tags":[null,"false"]}` trở thành từ điển Python sau.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Đối tượng JSON trở thành từ điển và mảng trở thành danh sách. Công cụ giữ nguyên thứ tự khóa, đối tượng rỗng và danh sách rỗng. Chỉ các giá trị `true`, `false` và `null` nằm ngoài chuỗi mới được đổi thành `True`, `False` và `None`. Khóa như `"12"` vẫn là chuỗi.

## Khi nào nên dùng json.loads

Với phản hồi API thay đổi khi chạy, dùng `json.loads(text)` sau `import json`. Với tệp đang mở, dùng `json.load(file)`. Literal Python hữu ích cho ví dụ cố định có thể chỉnh sửa mà không cần phân tích JSON mỗi lần. Để tạo mô hình có kiểu và xác thực, dùng [JSON sang Pydantic](../json-to-pydantic/).

## Số lớn và đầu vào không hợp lệ

Các chữ số nguyên được sao chép trực tiếp. ID như `9007199254740993` giữ nguyên giá trị chính xác. Công cụ giới hạn literal số nguyên ở 4.300 chữ số để phù hợp giới hạn chuyển đổi thập phân mặc định của Python. Số có dấu thập phân hoặc số mũ trở thành số thực Python và có thể bị làm tròn. Đặt mã định danh có số 0 ở đầu trong dấu ngoặc kép.

Các khóa đối tượng trùng lặp bị từ chối để tránh mất giá trị. Xóa chú thích và dấu phẩy cuối, đồng thời đặt khóa trong dấu ngoặc kép. Bạn có thể kiểm tra đầu vào sai định dạng bằng [Sửa JSON](../json-repair/). Công cụ nhận tối đa 256 KiB, 32 cấp vùng chứa lồng nhau và tổng cộng 20.000 thành viên đối tượng và phần tử mảng.
