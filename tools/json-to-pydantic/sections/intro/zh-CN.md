## 从 JSON 响应生成 Pydantic 模型

粘贴 JSON 对象或数组，或打开本地文件。命名根模型，然后复制代码或下载 `models.py`。生成器在浏览器中运行，并包含 Python 3.10+ 和 Pydantic v2 所需的导入。

例如，将模型命名为 `User` 并输入 `{"userId":42,"active":true}`。生成的类使用名为 `user_id` 的 Python 属性，同时通过别名接受原始键。

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

安装 Pydantic v2 后，在 JSON 字符串上调用 `User.model_validate_json(text)`。对生成的实例使用 `user.model_dump(by_alias=True, exclude_unset=True)` 可保留原始键并省略缺失字段。

## 如何处理数组、缺失字段和 null？

顶层数组使用 `RootModel`。生成器检查所有项并合并对象间的字段。嵌套模型位于使用它们的类之前。

如果每个对象都包含 `name` 但有些值为 null，`name: str | None` 等字段仍是必需的。如果有些对象省略它，`name: str | None = None` 允许不提供该字段。使用 FastAPI 验证 API 请求时，这些规则很重要。

## 使用代码前应检查什么？

空数组、仅含 null 的字段和不兼容的类型可能产生 `Any`。日期和 URL 保持为字符串。示例无法说明 API 保证哪些键、允许哪些值或应强制哪些约束。请根据 API 契约检查类型和默认值。需要与语言无关的描述，可使用 [JSON Schema 生成器](../json-schema-generator/)。
