## 将 INSERT 语句转换为 CSV

粘贴一条或多条 `INSERT INTO` 语句，或打开 UTF-8 SQL 文件。转换在浏览器中运行，不连接数据库。预览会随编辑更新。复制或下载完整 CSV，可在电子表格中检查种子数据。

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

列列表提供表头。没有列列表时，CSV 从第一条数据行开始。请在各语句中保持表名、可选模式名、列顺序和标识符引号用法一致。语句之间使用分号分隔。

## 可以使用哪些 SQL？

使用普通 `INSERT INTO … VALUES`，支持十进制数、布尔值、`NULL` 和单引号字符串。字符串内的撇号需要加倍。字符串中的逗号和换行仍在同一字段内。普通字符串中的反斜杠按字面处理。PostgreSQL 转义字符串仅支持双反斜杠和转义撇号。包含空格的标识符请使用双引号或反引号。

此工具读取字面量行，无法运行查询、计算函数、应用默认值或还原数据库转储。请先删除模式定义和其他语句。实际 SQLite 数据库可使用 [SQLite 查看器](/zh-CN/tools/sqlite-viewer/)打开。要从电子表格行生成语句，请使用 [CSV 转 SQL INSERT](/zh-CN/tools/csv-to-sql-insert-converter/)。

## NULL、文本与电子表格公式

默认情况下 SQL `NULL` 和空字符串都会生成空字段。NULL 选项将缺失值写为文本 `NULL`，这样它看起来与字面字符串 `'NULL'` 相同。CSV 不保存数据库类型。

公式保护会在可能触发电子表格公式的文本前添加撇号。只有在输入可信且需要原始文本时才应关闭。请将标识符作为文本导入电子表格，以保留前导零和长数字。[CSV 编辑器](/zh-CN/tools/csv-editor/)可帮助检查导出的字段。
