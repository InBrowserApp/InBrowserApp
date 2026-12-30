## 查找备份

打开 `about:support` 中的 Firefox 配置文件夹，在 `bookmarkbackups` 中查找 `bookmarks-2026-04-15_120_example.jsonlz4` 一类文件。先复制备份。手动备份的 `.json` 也可使用；`recovery.jsonlz4` 是标签页会话文件，不适用。

## 转换与导入

选择或拖入备份，检查数量和预览，下载 HTML。预览最多显示 20 个链接；所有支持的链接、重复项和文件夹层级均保留。在 Firefox 中选择 **管理书签 → 导入和备份 → 从 HTML 文件导入书签**。[导入 HTML](https://support.mozilla.org/zh-CN/kb/import-bookmarks-html-file)会添加书签；[恢复](https://support.mozilla.org/zh-CN/kb/restore-bookmarks-from-backup-or-move-them)会替换现有书签。重复导入可能产生重复项。Chrome 和 Edge 也可导入 HTML。

## 保留的内容

保留文件夹顺序、标题、HTTP 和 HTTPS 地址及有效的 Firefox 创建日期。跳过分隔线、内部搜索、其他网址方案及含凭据的链接；不保留标签、关键字和图标。本地处理文件；地址可能含个人信息或访问令牌，请保护好两个文件。

使用下载的 HTML 在[书签转 CSV](../bookmarks-to-csv-converter/)中查看链接。Chromium 的 `Bookmarks` 或 `Bookmarks.bak` 文件请使用 [Chrome 书签转 HTML](../chrome-bookmarks-to-html-converter/)。
