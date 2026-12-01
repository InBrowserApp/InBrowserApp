## 複製原始郵件標頭

開啟郵件原始碼並複製完整標頭，或開啟已儲存的 EML 檔案。在 Gmail 中，從郵件的「更多」選單選取「顯示原始郵件」。Outlook 在郵件詳細資料中提供網際網路標頭。分析器使用郵件的標頭部分，並在瀏覽器本機處理。請參閱 [Gmail](https://support.google.com/mail/answer/29436?hl=en) 和 [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook) 的說明。

## 查看 SMTP 傳遞路徑

郵件伺服器接收郵件時會在頂端新增一個 `Received` 標頭。時間軸會反轉這些欄位的順序，讓最早記錄的節點顯示在最前面。每個節點顯示傳送和接收伺服器、通訊協定（如有）及 UTC 記錄時間。開啟 **Received 標頭**，即可比較解析後的詳細資料與原始欄位。請參閱 [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) 和 [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html)。

## 了解節點之間的延遲

延遲是相鄰兩個記錄時間之間的差值。在範例中，傳送中繼站和接收中繼站記錄郵件的時間相差 42 秒。缺少時間戳記會造成時間資料的空缺。如果某個時間戳記早於上一個節點，請檢查伺服器時鐘是否有差異。標頭描述的是這份郵件副本中記錄的路徑。請使用郵件服務供應商的記錄來確認延遲發生的位置，或確認郵件是否抵達收件匣。
