## 生成 DMARC TXT 记录

输入您在电子邮件 From 地址中使用的域名，选择策略，并添加需要接收汇总报告的邮箱。生成器会在您编辑时构建 DNS 记录。请在 DNS 服务商处创建 TXT 记录，分别复制名称和值。对于 `example.com`，完整名称为 `_dmarc.example.com`。如果服务商会自动附加区域名称，请省略该后缀。例如，在 `example.com` 区域中，`_dmarc.news.example.com` 的相对名称是 `_dmarc.news`。如果已经发布了 DMARC 记录，请更新现有记录。

## 选择 DMARC 策略

如果需要观察哪些发件方通过了 DMARC 验证，可以从 `p=none` 开始。添加汇总报告地址会加入 `rua` 标签。例如，以下记录请求发送报告，但不请求隔离或拒收邮件。

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

查看报告，确认合法发件方通过了对齐的 SPF 或 DKIM 验证。`p=quarantine` 请求接收方将验证失败的邮件视为可疑邮件。`p=reject` 请求接收方拒收此类邮件，通常适用于严格控制发信的域名。只有在合法邮件已使用对齐的 DKIM 签名后才应使用此策略。接收方会应用自己的邮件递送策略。使用高级设置可为子域名设置不同的策略，或要求 DKIM 或 SPF 对齐时域名完全匹配。

## 发布和验证记录

在 DNS 服务商处保存 TXT 记录，并在更改传播后查询完整名称。如果服务商要求每个字符串不超过 255 字节，请将较长的值拆分为同一条 TXT 记录中的多个带引号字符串。如果汇总报告地址属于其他组织的域名，接收方域名可能需要授权接收报告。生成器在浏览器中创建记录。发布、DNS 验证和接收报告则通过您的 DNS 和电子邮件服务商完成。参阅 [RFC 9989 的 DMARC 策略](https://www.rfc-editor.org/rfc/rfc9989.html)和 [RFC 9990 的汇总报告](https://www.rfc-editor.org/rfc/rfc9990.html)。
