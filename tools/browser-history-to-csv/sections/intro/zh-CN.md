## 如何将浏览器历史记录导出为 CSV

请使用自己的桌面浏览器配置文件副本。先找到配置文件夹，再完全退出该浏览器，然后复制数据库。否则，近期访问记录可能仍保存在单独的预写日志中。重新打开此工具并选择副本。

- **Chrome 或 Edge** — 在 `chrome://version` 或 `edge://version` 中找到个人资料路径（Profile Path）。从该文件夹复制无扩展名的 `History` 文件。
- **Firefox** — 打开 `about:support` 并找到配置文件夹。复制 `places.sqlite`。只导出访问记录，不导出书签。

对于 Google Takeout JSON 文件，请使用 [Chrome 历史记录转 CSV](../chrome-history-to-csv-converter/)。对于导出的书签 HTML，请使用[书签转 CSV](../bookmarks-to-csv-converter/)。

## 每一行代表什么？

每次记录的访问占一行，最新的排在前面。两次访问同一页面会产生两行。标题来自页面记录，可能在访问后发生变化。访问记录显示页面打开的时间，而非停留时长。

转换器会处理 Chromium 和 Firefox 使用的不同起始日期。例如，`visited_utc` 可能显示为 `2024-01-01T00:00:00.123456Z`。在 Excel 中将该列作为文本导入，以保留六位小数。按 `hostname` 分组可统计每个主机的访问次数。

## 分享 CSV 之前

数据库保留在此浏览器中。CSV 包含完整地址，可能含有搜索词、私人链接或账户详情。分享前请在 [CSV 编辑器](../csv-editor/)中检查 `url` 和 `title` 列。可能被解释为电子表格公式的文本会加上单引号前缀。
