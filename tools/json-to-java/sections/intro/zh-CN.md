## 从 API 响应生成 Java 类

粘贴 JSON 对象或数组，或打开 UTF-8 文件。设置公共类名，然后复制代码或下载对应的 `.java` 文件。处理在浏览器中进行。代码包含属性名和推断类型，分享前请检查这些名称。

例如，`{"user_id":42,"active":true}` 生成公共字段 `Long userId` 和 `Boolean active`。Jackson 的 `@JsonProperty("user_id")` 将原始键映射到 Java 字段。嵌套对象会生成同一文件中的静态类。

## 使用 Jackson 读取 JSON

将 Jackson Databind 2.x 添加到项目中。使用默认类名和名为 `json` 的字符串，在处理 `IOException` 的方法中使用以下代码。

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

顶层数组生成 `ArrayList` 子类。对于 `[{"id":1,"name":"Ada"},{"id":2}]`，生成数组元素的类时会合并两条记录中的字段。第二项的 `name` 为 null。缺失字段和显式 null 在 Java 中可能具有相同的值。

## 检查推断的类型

字符串保持为字符串，包括日期和带前导零的 ID。整数使用 `Long` 或 `BigInteger`，小数使用 `BigDecimal`。空数组、仅含 null 的字段和混合类型可能需要 `JsonNode`。请根据 API 文档检查这些字段。不支持空属性名。

仅凭示例无法判断哪些字段必填。使用 [JSON Schema 生成器](../json-schema-generator/)单独描述结构，或为 Web 客户端[生成 TypeScript 类型](../json-to-typescript-zod/)。
