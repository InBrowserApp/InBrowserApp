## 将一批 EML 文件转换为 MBOX

一个 EML 文件保存一封邮件；一个 MBOX 文件则包含整个邮箱的邮件，方便您一起迁移一批导出的邮件。选择或拖入 `.eml` 文件，点击**转换为 MBOX**，然后下载一个 `.mbox` 文件。转换在浏览器中进行。

## 归档文件包含的内容

工具按所选顺序保留每封可读取邮件的邮件头、正文和 MIME 附件。它使用 mboxrd 格式，对邮件正文中可能被误认为邮件分隔符的行进行转义。如果有无法读取的文件，结果会列出跳过的文件名，让您在导入前核对每封邮件。

## 导入 MBOX 文件

在 Apple 邮件中，选择**文件 → 导入邮箱**，然后选择 **mbox 格式的文件**。在 Thunderbird 中，[ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) 扩展可以将 MBOX 文件导入本地文件夹。请将导入的邮件数量与下载面板中的数量进行核对。
