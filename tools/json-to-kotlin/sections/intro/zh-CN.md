## 从 JSON 生成 Kotlin 数据类

粘贴 JSON 对象或数组，或打开 UTF-8 文件。选择根类型名称，然后复制 Kotlin 代码或下载 `.kt` 文件。生成过程在浏览器中运行。代码包含属性名称，分享前请检查。

对于 `{"user_id":42,"active":true}`，生成器会创建包含 `val userId: Long` 和 `val active: Boolean` 的 `@Serializable` 数据类。`@SerialName("user_id")` 注解保留原始 JSON 键。嵌套对象会生成单独的类。

## 解码 API 响应

启用 Kotlin 序列化编译器插件并添加 `kotlinx-serialization-json` 库。使用默认类型名称，并将 JSON 字符串放在 `text` 中，即可在应用中使用以下表达式。

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

对于顶层数组，`Response` 是列表的类型别名。在 `[{"id":1,"name":"Ada"},{"id":2}]` 中，第二条记录缺少 name 键，因此元素类使用 `val name: String? = null`。如果每条记录都有该键，但部分值为 null，属性会设为可空类型，却不会设置默认值。

## 检查推断的类型

样本不能证明哪些字段是必需的。字符串会保留为字符串，包括日期。适合有符号 64 位范围的整数使用 `Long`。小数可能使用 `Double`，这可能导致舍入；用于金额前请检查精度。空数组、混合类型及超出支持范围的数字可能需要 `JsonElement`。

使用 [JSON Schema 生成器](../json-schema-generator/)单独描述数据，或为 Jackson [生成 Java 类](../json-to-java/)。
