## 从 JSON 生成 Go 结构体

粘贴 JSON 对象或数组，或打开本地文件。选择如 `User` 这样的导出类型名。将声明复制到包中，或下载完整 Go 源文件并调整包名。处理在浏览器内完成。

例如，`{"user_id":42,"active":true}` 会生成以下字段。Go 读取数据时，标签保留原始 JSON 键。

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## 数组和缺失字段如何处理？

生成器检查所有数组项并合并对象字段。嵌套对象使用内联结构体。类型已知的缺失或有时为 null 的字段会使用指针，缺失字段还会添加 `omitempty`。解码到新结构体时，缺失和 null 都可能变成 nil。

数字使用 `json.Number` 保持大型 ID 的精度。导入 `encoding/json`，按需调用 `Int64()` 或 `Float64()` 并检查错误。字符串（包括日期）保持为字符串。

## 需要检查什么？

空数组、混合类型和仅含 null 的示例会使某些类型未知，因此代码使用 `any`（Go 1.18 或更新版本）。键无法表示为标签的对象（例如键含逗号）使用 `map[string]any`。对于 `any` 中的数字，使用 `Decoder.UseNumber()` 避免舍入。

根据 API 契约检查推断的类型。示例不能保证哪些字段是必需的。使用 [JSON Schema 生成器](/zh-CN/tools/json-schema-generator/)探索模式。
