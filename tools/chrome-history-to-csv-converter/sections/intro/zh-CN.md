## 如何将 Chrome 浏览记录导出为 CSV？

在 Google 导出（Google Takeout）中选择 Chrome，勾选浏览记录。下载并解压归档文件，在 Chrome 文件夹里找到浏览记录的 JSON 文件，常用文件名为 `History.json`。转换器根据文件中的 `Browser History` 数组识别记录，文件名可以不同。不支持直接读取 ZIP、Chrome 用户配置目录中的数据库或 Google“我的活动”导出文件。

核对预览后下载 CSV。每次访问占一行，按原始顺序排列，重复访问同一页面也会分别保留。在 Excel 中按 `hostname` 分组可以统计各网站的访问次数，按 `visited_utc` 排序可以还原访问时间线。访问次数无法反映在网页上停留了多久。

## CSV 中各列的含义

- `visited_utc` 根据 `time_usec` 换算得出，后者表示从 Unix 纪元起经过的微秒数。例如，`1704067200123456` 对应 `2024-01-01T00:00:00.123456Z`。在 Excel 中请将这两列按文本导入，以保留全部位数。
- `hostname` 保留子域名。例如，`https://docs.example.org/guide` 的主机名是 `docs.example.org`。无法识别主机名时，该单元格留空，这条记录不参与主机名去重统计。
- `title` 和 `url` 分别是网页标题和网址。`page_transition` 记录 Chrome 识别的访问方式，例如点击链接（`LINK`）或输入网址（`TYPED`）。缺失的标题和访问方式留空。

## 浏览记录会上传吗？

转换在浏览器本地完成，不会请求网页或网站图标，也不会导出客户端 ID。CSV 使用 UTF-8 编码和逗号分隔符，可能被表格软件识别为公式的文本前会加上英文单引号。分享前请检查完整网址和标题，其中可能包含搜索词、私人文档链接或账号信息。

要导出收藏的网页，请使用[书签转 CSV](/zh-CN/tools/bookmarks-to-csv-converter/)。分享前可用 [CSV 编辑器](/zh-CN/tools/csv-editor/)筛选行。
