## 从 JSON 响应生成 C# 类

粘贴 JSON 对象或数组，或打开 UTF-8 JSON 文件。选择根类名，然后复制代码或下载 `Models.cs`。生成在浏览器中进行。属性名会出现在源代码中，分享前请检查。

例如，`{"user_id":42,"isActive":true}` 会生成名为 `UserId` 的 `long` 属性和名为 `IsActive` 的 `bool` 属性。即使 C# 名称需要更改，`JsonPropertyName` 特性也会保留原始 JSON 键。

## 使用 System.Text.Json 读取数据

将生成的文件添加到 .NET 8 项目。使用默认类名和名为 `json` 的字符串，可如下反序列化：

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

顶层数组生成集合类。对于 `[{"id":1,"name":"Ada"},{"id":2}]`，生成器检查两条记录，由于第二条省略了 `Name`，因此将其设为可空。在 C# 中，缺失属性和显式 null 都可能变为 null。

## 检查推断的类型

字符串保持为字符串，包括日期和带前导零的标识符。普通整数使用 `long`，常见小数使用 `decimal`。空数组、仅含 null 的字段、不兼容的值以及超出支持精度的数字可能生成 `JsonElement`。请根据 API 文档检查这些字段。

示例无法确定所有必填字段或未来的值。依赖模型前请使用更多响应进行测试。使用 [JSON Schema 生成器](../json-schema-generator/)单独描述数据，或为 Web 客户端使用 [JSON 转 TypeScript](../json-to-typescript-zod/)。
