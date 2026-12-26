## Googlebot 能抓取此网址吗？

粘贴网站 `/robots.txt` 中的规则，输入完整网址或 `/shop/item` 这样的路径，然后选择爬虫名称。结果会随编辑更新。根据行号找到决定结果的规则。要创建新文件，请使用 [robots.txt 生成器](../robots-txt-generator/)。

测试工具将提供的规则应用于路径和查询字符串，忽略 `#reviews` 等片段。它不会访问网站、检查 HTTP 响应或验证文件是否属于该主机。实际使用时，协议、主机和端口必须匹配。

## 哪条规则生效？

测试工具合并用户代理标识相同的组，不区分大小写。只有没有完全匹配的组时才使用 `*` 组。请测试 `Googlebot` 或 `Bingbot` 等产品标识，而不是浏览器的完整用户代理字符串。不同爬虫可能使用别名或其他备用组。

路径区分大小写。最长的匹配模式生效；长度相同时 `Allow` 优先。例如，`Disallow: /shop/` 会阻止 `/shop/item`，但 `Allow: /shop/public/` 允许爬虫访问 `/shop/public/catalog`。空的 `Disallow:` 不施加限制。

星号匹配零个或多个字符，末尾的美元符号限定结尾。因此 `Disallow: /*.pdf$` 会阻止 `/guide.pdf`，但不匹配 `/guide.pdf?v=2`。测试工具支持最大 500 KiB 的文件，并判断 `User-agent`、`Allow` 和 `Disallow`。`Sitemap` 等其他字段不决定抓取权限。

## 被阻止的页面仍会出现在搜索结果中吗？

会。搜索引擎可以通过链接发现其网址。被 robots.txt 阻止的爬虫通常无法读取页面的 `noindex` 指令。请使用身份验证保护私密内容。有关匹配规则，请参阅 [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) 和 [Google 示例](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)。
