## 如何移除链接中的跟踪参数

在 **待清理的链接** 中粘贴 HTTP 或 HTTPS 地址。一次清理多条链接时，每行放一条。结果会随输入更新，并显示移除的参数数量和名称。选择 **复制结果** 即可复制清理后的列表。文本处理在浏览器本地完成，工具不会打开这些链接。

## 可以移除哪些跟踪参数

工具可以移除 `utm_source` 和 `utm_campaign` 等活动标签、`fbclid` 和 `gclid` 等广告点击标识，以及 YouTube、Instagram、Spotify 和哔哩哔哩等网站的部分分享标识。例如，`https://example.com/search?q=coffee&utm_source=newsletter#results` 会变成 `https://example.com/search?q=coffee#results`，保留搜索词和结果锚点。

## 哪些链接内容会保留

工具会保留路径、锚点以及剩余查询参数的写法、编码和顺序，例如 YouTube 的播放时间和工具未识别的网站参数。带有 `X-Amz-Signature` 或 `sig` 等常见签名字段的链接会保持原样，因为修改查询参数可能影响访问。当前不支持的地址和其他非空行也会原样保留。
