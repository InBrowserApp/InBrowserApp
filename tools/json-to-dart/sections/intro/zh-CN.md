## 为 Flutter 生成 Dart 模型

粘贴 API 响应或打开 UTF-8 JSON 文件。设置根类型名称，然后将代码复制到项目中或下载 `.dart` 文件。生成过程在本地运行，代码保留原始 JSON 键。分享前请检查这些键。

对于 `{"user_id":42,"active":true}`，类包含 final 字段 `int userId` 和 `bool active`。`fromJson` 工厂读取 `user_id`，`toJson` 写入相同的键。嵌套对象会生成独立的类。

## 解码和编码响应

生成的 Dart 3 代码使用 `dart:convert`，无需安装包或执行构建步骤。使用默认名称，并将 JSON 字符串放在 `text` 中，即可在应用中调用以下辅助函数。

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

对于 `[{"id":1,"name":"Ada"},{"id":2}]`，`Response` 是 `List<ResponseItem>` 的别名。第二项没有 name，因此 `name` 变为 `String?`。缺失的字段写回时可能为 `null`。

## 检查推断的类型

样本无法涵盖 API 的所有可能响应。字符串（包括日期）仍为字符串。空列表和不兼容的值可能产生 `Object?`。请检查大型标识符和小数金额，因为 JSON 解码可能损失精度，尤其是在网页上。可以考虑将标识符作为字符串传输。

使用 [JSON 格式化工具](../json-formatter/)检查更多示例，或使用 [JSON Schema 生成器](../json-schema-generator/)描述预期结构。
