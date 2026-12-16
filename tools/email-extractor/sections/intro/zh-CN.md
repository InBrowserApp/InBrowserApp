## 如何从文本中提取邮箱地址

粘贴邮件收件人栏、会议笔记或电子表格单元格内容。列表会随输入实时更新，姓名、尖括号和周围标点不会被保留。复制地址或下载每行一个地址的纯文本文件。

例如，`Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` 包含三个匹配项。开启**删除重复项**后，列表按原顺序保留两个地址。

- `Ana@example.org`
- `sam+team@events.example.com`

## 哪些地址会被视为重复？

域名不区分大小写，因此保留 `Ana@example.org` 的首次写法。@ 前面的部分可能区分大小写，提取器会将 `Ana@example.org`、`ana@example.org` 和 `Ana+work@example.org` 分别保留。它不会应用特定服务商针对点号或加号标签的规则。关闭去重可保留每次出现的地址。

## 提取器能识别什么？

它查找域名中含点号的常见 ASCII 邮箱地址，包括子域名和加号标签。不支持带引号的本地部分、非 ASCII 地址，以及 `name [at] example.com` 这样的混淆形式。使用前请检查列表，尤其是原文含有代码或网址时。

文本留在浏览器中。工具不会打开链接或联系邮件服务器。找到地址并不代表邮箱一定存在。可用[邮箱验证器](/zh-CN/tools/email-validator/)检查单个地址的语法。
