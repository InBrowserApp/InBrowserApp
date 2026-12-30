## 在哪里找到 Firefox 书签备份

在 Firefox 中打开 `about:support` 并找到配置文件夹。打开 `bookmarkbackups`，复制书签消失前日期的 `.jsonlz4` 文件。也可以使用书签库中手动创建的 `.json` 备份。会话恢复文件包含标签页，不能在此使用。

## 不恢复整个备份即可导入 HTML

选择备份，检查预览并下载 HTML 文件。在 Firefox 中打开“管理书签”，然后选择“导入和备份”及“从 HTML 文件导入书签”。[导入 HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file)会添加书签，可能产生重复项。[恢复备份](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them)则会替换现有书签。

## HTML 包含什么

预览最多显示 20 条书签。下载的 HTML 文件包含所有支持的链接、标题和有效的添加日期。

转换器保留 HTTP 和 HTTPS 链接、文件夹顺序及重复项，跳过内部查询和包含登录凭据的链接。不转移标签、图标和分隔线。转换在此浏览器中进行。网址可能包含私人信息，请妥善保管两个文件。

使用[书签转 CSV 转换器](../bookmarks-to-csv-converter/)在电子表格中检查导出的链接。Chromium 配置文件请使用 [Chrome 和 Edge 转换器](../chrome-bookmarks-to-html-converter/)。
