## 生成 UTM 广告系列链接

粘贴目标网址并填写广告系列参数。使用**复制网址**，将生成的链接添加到电子邮件、广告或社交媒体帖子中。选择**使用示例**，查看包含现有查询参数和页面片段的示例。

## 选择广告系列参数

Google Analytics 建议使用 `utm_source` 标明访问来源、`utm_medium` 标明渠道、`utm_campaign` 标明广告系列名称。对于电子邮件，你可以分别使用 `newsletter`、`email` 和 `spring_launch`。如果报告需要，可以添加广告系列 ID 或来源平台。使用 `utm_term` 标明付费关键词，使用 `utm_content` 区分链接或广告素材变体。[Google Analytics 广告系列网址指南](https://support.google.com/analytics/answer/10917952)

## 保留现有查询参数和片段

填写字段时，生成器会替换对应的 UTM 标记；留空则保留已有标记。例如，对于以 `?category=shoes#featured` 结尾的网址，生成器添加广告系列标记时会保留类别和片段。结果中的空格和非 ASCII 文本等值会经过编码。

## 保持广告系列名称一致

分析工具可能将 `Newsletter` 和 `newsletter` 作为不同的值报告。请在各个链接中保持拼写和大小写一致。要比较同一广告系列中的不同位置，可以保持广告系列名称不变，改变内容值，例如 `header_button` 和 `footer_link`。
