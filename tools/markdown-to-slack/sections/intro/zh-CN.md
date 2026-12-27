## 为 Slack 应用通知设置格式

粘贴发布说明、议题或报告中的 Markdown。复制 mrkdwn 文本用于接受该格式的 Slack API 字段，或选择 **Section JSON** 获取单个 Block Kit section。将该对象添加到载荷的 `blocks` 数组中。转换器在本地运行，不会发送消息或打开链接。

Slack 在不同位置使用不同格式。消息编辑器可能会原样显示 API 语法。如果应用已使用 [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/)，它可以直接接受标准 Markdown。

## mrkdwn 中有哪些变化？

- `**Ready**` 变为 `*Ready*`。标题变为粗体行，斜体使用下划线，删除线两侧各使用一个波浪号。
- `[Docs](https://example.org/guide)` 变为 `<https://example.org/guide|Docs>`。HTTP、HTTPS 和 mailto 链接使用 Slack 语法。相对链接需要绝对 URL 才能点击。
- 列表使用项目符号、数字或任务符号。表格变为代码块中的纯文本。图片使用替代文本和链接。原始 HTML 显示为文本。

转换器会转义字面字符 `&`、`<` 和 `>`，使 `<@U123>` 等文本不会变成手动提及。Slack 无法完全对应所有 Markdown 功能。发送前请检查嵌套强调、字面格式字符和包含反引号的代码。

## section 可以有多长？

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) 最多接受 3,000 个字符。计数器在 JSON 编码前计算转换后的 mrkdwn，包括转义序列。JSON 选项将 `verbatim` 设为 `true`，以限制自动解析。详见 [Slack 文本格式](https://docs.slack.dev/messaging/formatting-message-text/)。

对于较长的消息，请在段落边界拆分 Markdown。可使用 [Markdown 转文本转换器](/zh-CN/tools/markdown-to-text-converter/)获得纯文本，或在 [Markdown 预览器](/zh-CN/tools/markdown-previewer/)中查看源内容。
