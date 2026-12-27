## 将 JSON 转换为 Python dict 或 list

粘贴 JSON 对象或数组，或打开 UTF-8 编码的 JSON 文件。转换器在浏览器本地运行。可将表达式直接粘贴到 Jupyter Notebook、测试用例或脚本中。点击下载即可生成 `data.py`，并将相同的值赋给变量 `data`。文件包含原始数据，分享前请检查内容。

例如，`{"id":"007","active":true,"tags":[null,"false"]}` 会转换为以下 Python 字典。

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

JSON 对象转换为字典，数组转换为列表。转换器保留键顺序、空对象和空列表。转换器会将 `true`、`false` 和 `null` 转换为 `True`、`False` 和 `None`，字符串中的同名文本保持不变。`"12"` 这样的键仍为字符串。

## 何时使用 json.loads

对于运行时变化的 API 响应，在 `import json` 后使用 `json.loads(text)`。对于已打开的文件，使用 `json.load(file)`。Python 字面量适用于无需每次解析 JSON 就能编辑的固定示例。如需类型模型和验证，请使用 [JSON 转 Pydantic](../json-to-pydantic/)。

## 大数和无效输入

转换器会逐位保留整数。`9007199254740993` 这样的 ID 保留精确值。为符合 Python 默认的十进制转换限制，转换器将整数字面量限制为 4,300 位。带小数点或指数的数字会转换为 Python 浮点数，可能发生舍入。带前导零的标识符请加引号。

转换器拒绝重复的对象键，以免丢失值。请删除注释和尾随逗号，并用双引号括住键。可使用 [JSON 修复](../json-repair/) 检查格式错误的输入。转换器最多接受 256 KiB、32 层嵌套容器，以及合计 20,000 个对象成员和数组元素。
