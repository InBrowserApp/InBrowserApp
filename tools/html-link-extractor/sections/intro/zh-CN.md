## 如何从 HTML 提取链接

粘贴文章、导航菜单或邮件模板的源码，或打开不超过 2 MiB 的 UTF-8 HTML 文件。提取器按文档顺序列出链接，包括重复项。它在本地读取标记，不加载图片、运行脚本或打开链接。

选择**复制 URL**，每行复制一个目标地址。选择**下载 CSV**，可在电子表格中一起查看目标地址、链接文本和 `rel` 值。重复链接有助于比较同一目标使用的标签。

## 将相对链接转换为完整 URL

例如，粘贴以下链接，并将 `https://example.org/docs/start` 输入为原始页面 URL。

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

目标地址为 `https://example.org/prices`，链接文本为 `Pricing`，关系为 `nofollow`。如果 HTML 中的第一个 `<base href>` 有效，则优先使用它。没有基地址时，相对链接保持原样。

## 包含哪些链接？

提取器读取 `<a>` 和 `<area>` 上非空的 `href` 值，包括网页链接、片段、邮件和电话链接。它跳过 `javascript:` 和 `data:` 等其他方案。图片链接可以使用替代文本。标签来自源码，可能与渲染页面不同。

仅由脚本创建的链接不会出现在静态 HTML 中。纯文本或 Markdown 请使用[从文本中提取网址](/zh-CN/tools/url-extractor/)。要阅读周围段落，请使用 [HTML 转文本转换器](/zh-CN/tools/html-to-text-converter/)。
