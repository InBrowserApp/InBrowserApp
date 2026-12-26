## 从 JSON 生成 Rust 结构体

粘贴 API 响应或打开 UTF-8 JSON 文件。选择根类型名，然后复制 Rust 代码或下载 `.rs` 文件。生成器在本地运行。生成的代码保留原始键名，不包含示例值。

对于 `{"userId":42,"active":true}`，结构体包含字段 `user_id: i64` 和 `active: bool`。属性 `#[serde(rename = "userId")]` 保留 JSON 键。嵌套对象有各自的结构体。

## 使用 Serde 反序列化响应

在 Cargo 项目中运行 `cargo add serde --features derive` 和 `cargo add serde_json`。使用默认根名称时，可用 `serde_json::from_str::<Response>(text)` 解析 JSON 字符串。在应用中处理返回的 `Result`。

对于顶层数组，`Response` 是 `Vec` 的类型别名。在 `[{"id":1,"name":"Ada"},{"id":2}]` 中，第二项没有 name 字段，因此该字段的类型为 `Option<String>`。缺失值和 null 都会反序列化为 `None`，默认序列化为 `null`。

## 检查推断的类型

整数在可能时使用 `i64` 或 `u64`。浮点值使用 `f64`，可能会对小数舍入。混合类型、空数组和仅为 null 的字段可能需要 `serde_json::Value`。非常大的数字可能损失精度或超出解析器范围。建议用更多样本验证生成的类型。如果 JSON 解析失败，可使用 [JSON 格式化工具](../json-formatter/)检查。
