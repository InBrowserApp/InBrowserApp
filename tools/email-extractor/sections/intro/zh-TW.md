## 如何從文字擷取電子郵件地址

貼上郵件收件人欄、會議筆記或試算表儲存格內容。清單會隨輸入即時更新，姓名、尖括號和周圍標點不會保留。複製地址或下載每行一個地址的純文字檔。

例如，`Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` 包含三個符合項目。開啟**移除重複項目**後，清單依原順序保留兩個地址。

- `Ana@example.org`
- `sam+team@events.example.com`

## 哪些地址會被視為重複？

網域名稱不區分大小寫，因此保留 `Ana@example.org` 的首次寫法。@ 前面的部分可能區分大小寫，擷取工具會將 `Ana@example.org`、`ana@example.org` 和 `Ana+work@example.org` 分別保留。它不會套用特定服務商針對點號或加號標籤的規則。關閉去重可保留每次出現的地址。

## 擷取工具能辨識什麼？

它尋找網域中含點號的常見 ASCII 電子郵件地址，包括子網域和加號標籤。不支援帶引號的本地部分、非 ASCII 地址，以及 `name [at] example.com` 這類混淆形式。使用前請檢查清單，尤其是原文含有程式碼或網址時。

文字留在瀏覽器中。工具不會開啟連結或聯絡郵件伺服器。找到地址不代表信箱一定存在。可用[電子郵件驗證工具](/zh-TW/tools/email-validator/)檢查單一地址的語法。
