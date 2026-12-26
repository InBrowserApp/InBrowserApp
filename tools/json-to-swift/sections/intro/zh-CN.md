## 从 JSON 生成 Swift 结构体

粘贴 JSON 对象或数组，或打开 UTF-8 文件。设置根类型名称，然后将代码复制到 Xcode 或下载 `.swift` 文件。生成器在浏览器中运行。生成的代码包含 JSON 键，分享前请检查。

对于 `{"user_id":42,"active":true}`，生成的结构体包含 `let userId: Int64` 和 `let active: Bool`。`CodingKeys` 枚举将 `userId` 映射到 `"user_id"`。使用默认的键解码策略，使映射应用于原始键。

## 解码 API 响应

使用默认名称，将 JSON 放在名为 `data` 的 Foundation `Data` 值中，在可抛出错误的函数中解码。

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

对于 `[{"id":1,"name":"Ada"},{"id":2}]`，`Response` 是数组的类型别名。第二条记录没有名称，因此元素结构体使用 `let name: String?`。缺失的键和显式的 `null` 都会解码为 `nil`。再次编码模型时可能省略这些键。

## 检查推断的类型

示例不能证明字段始终存在。日期仍为字符串。有符号 64 位整数使用 `Int64`。小数解码为 `Double` 时可能发生舍入。请根据 API 契约检查金额和大型标识符。空数组、混合值和仅含 null 的字段可能使用随附的 `JSONValue` 类型。极大的数字可能超出解码器限制。

使用 [JSON Schema 生成器](../json-schema-generator/)单独描述响应，或为 Android 客户端[生成 Kotlin 数据类](../json-to-kotlin/)。
