## 如何找到 Firefox 会话备份？

如果启动 Firefox 后发现标签页不见了，先试试“历史 → 恢复先前的浏览状态”。如果你有备份，又想保留当前窗口，可以把备份中的网址提取为书签。工具只读取你选择的文件，不会改动 Firefox 配置文件。

在桌面版 Firefox 地址栏输入 `about:support`，打开配置文件所在的文件夹。在 `sessionstore-backups` 中查找 `recovery.jsonlz4`、`recovery.baklz4` 或 `previous.jsonlz4` 等文件。Firefox 关闭时，配置文件夹中也可能有 `sessionstore.jsonlz4`。重启 Firefox 前请先把文件复制到安全的位置，以免新会话覆盖备份。

## 能找回哪些标签页的网址？

选择一份备份副本，或选择未压缩的 Firefox 会话 JSON 文件。预览最多显示 20 个标签页。备份中的每个窗口都对应一个带编号的文件夹，例如 `Firefox 1`。如果你在同一个标签页里依次访问了 A、B 和 C，然后退回 B，提取结果中就只有 B。如果两个标签页都停在 B，就会得到两条书签。

导出时会按标签页顺序保留 HTTP 和 HTTPS 链接，跳过浏览器内部页面、本地文件和内含登录信息的网址。已关闭的标签页和窗口、隐私窗口以及各标签页的其他浏览记录都不会导出。HTML 文件无法恢复登录状态、表单内容或标签页组。

## 如何打开找回的网页？

下载 `bookmarks.html`。在 Firefox 中依次选择“管理书签 → 导入和备份 → 从 HTML 文件导入书签”。导入会添加新书签，重复导入会产生重复项。网页标题和网址可能包含个人信息，请妥善保管备份和 HTML 文件，不要公开分享。

`bookmarkbackups` 中的文件保存的是书签，不含打开的标签页。请用 [Firefox 书签转 HTML 转换器](/zh-CN/tools/firefox-bookmarks-to-html-converter/)处理这类文件。如果想在电子表格中整理找回的链接，可用[浏览器书签转 CSV](/zh-CN/tools/bookmarks-to-csv-converter/)转换下载的 HTML 文件。
