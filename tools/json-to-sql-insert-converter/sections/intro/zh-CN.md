## 将 API 响应转换为 SQL 行

粘贴 JSON 对象或对象数组，或打开 UTF-8 文件。选择执行语句的数据库，并输入不带外围引号的现有表名。如有需要，单独输入模式。复制或下载 SQL 前请检查预览。转换器在本地运行，绝不连接数据库。

例如，使用 SQLite 和表 `users`，输入以下内容

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

得到

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## JSON 值如何映射到 SQL

每个不同的顶层键成为带引号的列名。缺失键和 JSON `null` 都生成 SQL `NULL`，因此缺失字段不会触发列默认值。空字符串保持为空。SQLite 将仅大小写不同的 ASCII 列名视为相同。

数字按原样输出，数据库和列类型决定存储精度。将 `"0012"` 等标识符作为文本列中的字符串保留。布尔值在 PostgreSQL 中变为 `TRUE` 或 `FALSE`，在 SQLite 中变为 `1` 或 `0`。

嵌套对象和数组作为 JSON 文本整体保留。要将嵌套属性拆分为列，请先使用 [JSON 扁平化工具](../json-flattener/)。电子表格数据请使用 [CSV 转 SQL 转换器](../csv-to-sql-insert-converter/)。

输出每批最多 500 行。运行前请检查列类型、约束和权限。重复插入可能产生重复数据或违反唯一约束。
