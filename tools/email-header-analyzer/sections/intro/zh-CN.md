## 复制原始邮件标头

打开邮件源代码并复制完整标头，或打开保存的 EML 文件。在 Gmail 中，从邮件的“更多操作”菜单中选择“显示原始邮件”。Outlook 在邮件详细信息中提供 Internet 标头。分析器使用邮件的标头部分，并在浏览器本地处理。请参阅 [Gmail](https://support.google.com/mail/answer/29436?hl=en) 和 [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook) 的说明。

## 查看 SMTP 传递路径

邮件服务器接收邮件时会在顶部添加一个 `Received` 标头。时间线将这些字段反向排列，使最早记录的节点显示在最前面。每个节点显示发送和接收服务器、协议（如果有）以及 UTC 记录时间。打开 **Received 标头**，可将解析后的详情与原始字段进行比较。参阅 [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) 和 [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html)。

## 理解节点之间的延迟

延迟是相邻两个记录时间之间的差值。在示例中，发送中继和接收中继记录邮件的时间相差 42 秒。缺少时间戳会导致时间线上出现空缺。如果某个时间戳早于上一节点，请检查服务器时钟是否存在差异。标头描述的是这份邮件副本中记录的路径。请使用邮件服务商的日志确认延迟发生的位置，或确认邮件是否到达收件箱。
