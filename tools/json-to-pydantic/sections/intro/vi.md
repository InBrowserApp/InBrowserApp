## Tạo mô hình Pydantic từ phản hồi JSON

Dán đối tượng hoặc mảng JSON, hoặc mở tệp trên thiết bị. Đặt tên mô hình gốc, rồi sao chép mã hoặc tải `models.py`. Công cụ chạy trong trình duyệt và bao gồm các lệnh import cho Python 3.10+ và Pydantic v2.

Ví dụ, đặt tên mô hình là `User` và nhập `{"userId":42,"active":true}`. Lớp được tạo dùng thuộc tính Python tên `user_id` nhưng vẫn nhận khóa gốc qua bí danh.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Sau khi cài Pydantic v2, gọi `User.model_validate_json(text)` với chuỗi JSON. Dùng `user.model_dump(by_alias=True, exclude_unset=True)` trên đối tượng thu được để giữ khóa gốc và bỏ các trường không có.

## Mảng, trường thiếu và null được xử lý thế nào?

Mảng cấp cao nhất dùng `RootModel`. Công cụ xét mọi phần tử và hợp nhất trường giữa các đối tượng. Mô hình lồng nhau xuất hiện trước các lớp sử dụng chúng.

Nếu mọi đối tượng đều có `name` nhưng một số giá trị là null, trường như `name: str | None` vẫn bắt buộc. Nếu một số đối tượng bỏ trường đó, `name: str | None = None` cho phép bỏ qua. Các quy tắc này quan trọng khi xác thực yêu cầu API bằng FastAPI.

## Cần kiểm tra gì trước khi dùng mã?

Mảng rỗng, trường chỉ có null và các kiểu không tương thích có thể tạo `Any`. Ngày và URL vẫn là chuỗi. Mẫu không cho biết API đảm bảo khóa nào, cho phép giá trị nào hoặc cần áp dụng ràng buộc nào. Hãy đối chiếu kiểu và giá trị mặc định với hợp đồng API. Để có mô tả độc lập ngôn ngữ, thử [công cụ tạo JSON Schema](../json-schema-generator/).
