## 将播放列表转换为电子表格

打开 UTF-8 编码的 M3U 或 M3U8 文件，查看前十个条目。下载 CSV 后，可在 Excel 或 LibreOffice 中按时长排序曲目、检查重复路径或比较频道分组。每个非空行代表一个路径或网址，以 `#` 开头的行除外。转换器保留原始顺序和重复条目。

例如，`#EXTINF:183,Evening walk` 后面是 `Music/walk.flac` 时，该行包含标题 Evening walk、该相对路径和 183 秒的时长。如果列表里只有路径，标题和时长两列会留空。移动文件后，可使用 [M3U 路径转换器](/zh-CN/tools/m3u-path-converter/)更新文件夹名称。

## 包含哪些 IPTV 字段？

CSV 使用七列。`title`、`location`、`group` 和 `duration_seconds` 后面依次是 `tvg-id`、`tvg-name` 和 `tvg-logo`。标题可包含逗号。`-1` 等负时长表示长度未知，时长字段留空。台标网址会以文本形式导出。

转换器读取条目上的 `group-title`，并支持使用 `#EXTGRP` 为一组连续频道分组。空的分组指令或明确的分组标题会结束前一分组。播放器选项和其他注释被省略。包含 `#EXT-X-` 指令的 HLS 清单描述的是流，不能在此转换。普通播放列表中的频道仍可能指向 HLS 网址。

## 在 Excel 中打开 CSV

以逗号为分隔符，将 CSV 作为 UTF-8 导入。将 ID 和位置列设置为文本，以保留前导零并防止自动转换。类似公式的单元格会用撇号保护。分享前请检查私有路径和访问令牌。文件保留在浏览器中，不会访问媒体地址。

使用 [CSV 编辑器](/zh-CN/tools/csv-editor/)删除敏感列，或使用 [CSV 转 XLSX 转换器](/zh-CN/tools/csv-to-xlsx-converter/)创建工作簿。
