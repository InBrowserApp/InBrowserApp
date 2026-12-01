## 打开 GraphQL Schema

粘贴 GraphQL Schema 定义语言（SDL）内容、打开 Schema 文件，或导入 JSON 格式的 GraphQL 内省结果。选择**浏览 Schema**，即可浏览类型和自定义指令。你可以使用已保存的 Schema，也可以查看浏览器无法访问的 API 的 Schema。

## 从字段跳转到其类型

选择**使用示例**并打开查询根类型。找到 `book` 字段，查看其必填参数 `id: ID!`，然后选择 `Book` 查看可以请求的字段。末尾的 `!` 表示非空类型。`[Book!]!` 中的方括号表示列表，感叹号则表明列表及其元素是否可以为空。

## 读取内省结果 JSON

打开从 GraphQL 客户端保存的内省结果。本工具接受包含 `__schema` 的 JSON 对象，也接受包含 `data.__schema` 的响应。普通 GraphQL 查询响应包含的是记录，而不是 Schema 信息。请使用客户端的 Schema 导出功能或内省查询，获取描述 API 的文件。
