## 将 Outlook PST 文件夹转换为 MBOX

选择或拖入 Outlook 数据文件（`.pst`），选择“收件箱”或“已发送邮件”等邮件文件夹，然后点击**导出为 MBOX**。文件准备好后，下载生成的 `.mbox` 文件。每个 MBOX 包含所选文件夹内的邮件。要迁移子文件夹，请选中它并再次导出。你可以先从较小的文件夹开始，在新的邮件应用中检查结果，再迁移其余邮件。

如果还没有 PST，请打开 Windows 版经典 Outlook，选择**文件 → 打开和导出 → 导入/导出 → 导出到文件 → Outlook 数据文件 (.pst)**，然后选择要备份的文件夹。如果之后需要逐个导出子文件夹，请勾选包含子文件夹。如果已有 PST 备份，可直接在这里打开。

## 将 MBOX 导入 Apple Mail 或 Thunderbird

- **Mac 上的 Apple Mail：**在“邮件”中选择**文件 → 导入邮箱**，选择 **mbox 格式的文件**，然后选择下载的文件。在边栏的**导入**下找到导入的邮件，再将其移动到所需邮箱。
- **Thunderbird：**安装 [ImportExportTools NG 附加组件](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/)。在**本地文件夹**下，右键点击目标文件夹，打开该附加组件的菜单，选择导入 MBOX 文件的选项。

也可以先用 [MBOX 查看器](../mbox-viewer/)检查邮件，再进行导入。如果需要单独的邮件文件，请使用 [MBOX 转 EML 转换器](../mbox-to-eml-converter/)。

## 邮件导出保留哪些内容

MBOX 在单个文件中存储多封邮件。转换器从 PST 重建每封邮件，包括可用的已保存日期、可阅读的纯文本和 HTML，以及随邮件保存的附件。联系人、日历条目和任务仍保留在 PST 中；Outlook 类别和规则仍保留在 Outlook 中。保存的时间戳以 UTC 写入。嵌入的 Outlook 项目以及仅以 RTF 格式保存正文的邮件可能不完整。如果转换器报告内容缺失，在将导出结果作为备份之前，请将受影响的文件夹与原始文件核对。

浏览器会在你的设备上读取 PST 并创建 MBOX。转换已有存档时，无需登录或安装 Outlook。对于大型存档，建议先从一个较小的邮件文件夹开始。如果你有 OST 缓存，请先从 Outlook 导出 PST。
