## 分析 HTTP 缓存标头

从浏览器开发者工具的“网络”选项卡复制某个请求的响应标头。对于以一致方式处理 HEAD 和 GET 的端点，也可以使用 `curl -I` 的输出。每行粘贴一个标头，HTTP 状态行可有可无。如果文本包含一连串 HTTP 响应，分析器会使用最后一个响应。文本在浏览器中处理。

## 比较浏览器和 CDN 的缓存有效期

对于 `Cache-Control: public, max-age=300, s-maxage=3600`，浏览器的新鲜度有效期为五分钟。CDN 或代理等共享缓存的有效期为一小时，因为 `s-maxage` 在共享缓存中优先生效。如果两个时长指令均不适用，分析器会在可用时使用 `Expires` 与 `Date` 之间的差值。

有效期从源站生成响应时开始计算，因此响应到达时可能已经消耗了一部分。查看 `Age` 可了解上游缓存报告的响应龄期。这些标头描述的是缓存策略；要确认命中还是未命中，请查看 CDN 的响应标头或日志。请求方法、响应状态、授权信息和 CDN 配置也可能影响存储。

## 了解存储和重新验证

`no-store` 指示缓存不要存储响应。`private` 将存储范围限制在用户自己的缓存中。`no-cache` 要求重用前进行检查。缓存可以使用 `ETag` 或 `Last-Modified` 发起条件请求，完成检查。如果内容未更改，服务器可以返回 `304 Not Modified`。当 `private` 或 `no-cache` 在引号中指定字段时，支持这种形式的缓存可以省略这些字段。分析器描述的是包含所有字段的响应。

`Vary` 告诉缓存哪些请求标头用于区分响应的不同版本。例如，`Vary: Accept-Encoding` 根据客户端接受的编码区分响应。`Vary: *` 会阻止通过标头值将已存储的响应与后续请求匹配。参阅 [MDN 的 HTTP 缓存指南](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)和 [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html)。
