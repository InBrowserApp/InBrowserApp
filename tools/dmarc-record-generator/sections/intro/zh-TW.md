## 產生 DMARC TXT 記錄

輸入您在電子郵件 From 地址中使用的網域，選擇政策，並新增要接收彙總報告的信箱。產生器會在您編輯時建立 DNS 記錄。請在 DNS 服務供應商處建立 TXT 記錄，分別複製名稱與值。對於 `example.com`，完整名稱為 `_dmarc.example.com`。如果供應商會自動附加區域名稱，請省略該後綴。例如，在 `example.com` 區域中，`_dmarc.news.example.com` 的相對名稱是 `_dmarc.news`。如果已經發布 DMARC 記錄，請更新現有記錄。

## 選擇 DMARC 政策

如果需要觀察哪些寄件者通過 DMARC 驗證，可以從 `p=none` 開始。新增彙總報告地址會加入 `rua` 標籤。例如，以下記錄要求傳送報告，但不要求隔離或拒收郵件。

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

查看報告，確認合法寄件者通過已對齊的 SPF 或 DKIM 驗證。`p=quarantine` 要求接收方將驗證失敗的郵件視為可疑郵件。`p=reject` 要求接收方拒收這類郵件，通常適用於嚴格控管寄信的網域。只有在合法郵件已使用對齊的 DKIM 簽署後才應使用此政策。接收方會套用自己的郵件傳遞政策。使用進階設定可為子網域設定不同政策，或要求 DKIM 或 SPF 對齊時網域完全相符。

## 發布並驗證記錄

在 DNS 服務供應商處儲存 TXT 記錄，並在變更傳播後查詢完整名稱。如果供應商要求每個字串不超過 255 位元組，請將較長的值拆分為同一筆 TXT 記錄中的多個引號字串。如果彙總報告地址屬於其他機構的網域，接收方網域可能需要授權接收報告。產生器會在瀏覽器中建立記錄；發布、DNS 驗證和接收報告則由您的 DNS 與電子郵件服務供應商處理。請參閱 [RFC 9989 的 DMARC 政策](https://www.rfc-editor.org/rfc/rfc9989.html)和 [RFC 9990 的彙總報告](https://www.rfc-editor.org/rfc/rfc9990.html)。
