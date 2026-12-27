## 将 YouTube 观看记录导出到 Excel

在 Google Takeout 中选择“YouTube 和 YouTube Music”并包含历史记录。如果希望时间戳更容易排序，请选择 JSON。下载并解压归档文件，从历史记录文件夹中选择 `watch-history.json` 或 `watch-history.html`。文件名可能经过翻译。留意文件名中的“观看记录”，以免选到搜索记录。

检查预览后下载 CSV。在 Excel 中以 UTF-8、逗号分隔符导入，将 ID 和时间列设为文本以保留原始值。如需 Excel 工作簿，请使用 [CSV 转 XLSX](../csv-to-xlsx-converter/)。

## 每行代表什么？

每个包含可识别 YouTube 视频链接的条目按文件顺序生成一行。同一视频观看三次会生成三行。按 `video_id` 分组可统计重复观看，按 `channel` 分组可查看最常出现的频道。观看记录不表示观看了多久。

- `watched_at` 保留文件中记录的观看时间。JSON 通常包含 UTC 时间戳，HTML 可能显示本地日期和时区。
- `video` 保留 HTML 中的链接标题或 JSON 中记录的活动文本，后者可能包含“观看了”等文字。`video_url` 保留链接。
- 缺少 `channel` 和 `channel_url` 时相应字段留空。没有可用视频链接的条目，包括部分已移除的视频，会被跳过。

## 分享 CSV 之前

转换器在本地运行，从不打开链接。可能被电子表格识别为公式的内容会加上单引号前缀（`video_id = '-abcdefghij`）。标题和链接仍可能暴露个人兴趣，分享前请在 [CSV 编辑器](../csv-editor/)中检查文件。
