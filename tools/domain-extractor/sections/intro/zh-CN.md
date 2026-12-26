## 从一列 URL 中提取域名

从电子表格、书签列表或报告中，每行粘贴一个网址。工具会移除协议、登录信息、端口、路径、查询参数和片段标识符，按原始顺序保留每个域名首次出现的结果。可以将结果复制到新列或下载为纯文本文件。

例如，`https://shop.example.co.uk/cart?id=42` 和 `www.example.co.uk` 会得到一个结果 `example.co.uk`。保留子域名后则得到两个主机名：`shop.example.co.uk` 和 `www.example.co.uk`。关闭去重可保留重复结果。

## 什么算作域名？

默认结果是可注册域名，有时也称为根域名。它由公共后缀及其左侧的一个标签组成。如果只取主机名的最后两部分，所有使用该后缀的网站都会得到 `co.uk`。

内置的公共后缀列表还包含私有后缀。例如，`alice.github.io` 和 `bob.github.io` 仍会被视为不同的网站。输出统一为小写。国际化域名使用 ASCII [Punycode](/zh-CN/tools/unicode-punycode-converter/)，因此 `bücher.de` 会变为 `xn--bcher-kva.de`。

## 为什么结果比输入行数少？

工具接受 HTTP 和 HTTPS 链接、以 `//` 开头的地址，以及可带路径的裸主机名。空行、电子邮件地址、IP 地址、无效主机名、没有网站名称的后缀，以及内置列表中没有的后缀都会被跳过。即使关闭去重，被跳过的行也不会留下占位项。处理完全在浏览器中进行，不会检查网站是否存在。

对于段落中的链接，请先[从文本中提取 URL](/zh-CN/tools/url-extractor/)。对于网页源代码，请使用 [HTML 链接提取工具](/zh-CN/tools/html-link-extractor/)。
