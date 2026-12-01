## 如何移除連結中的追蹤參數

將 HTTP 或 HTTPS 網址貼到**待清理的連結**。若要一次清理多個網址，請每行輸入一個。結果會隨輸入更新，並顯示已移除參數的數量和名稱。選取**複製結果**即可複製清單。工具在瀏覽器中處理文字，不會開啟連結。

## 會移除哪些追蹤參數？

工具會移除 `utm_source` 和 `utm_campaign` 等常見活動標籤、`fbclid` 和 `gclid` 等廣告點擊 ID，以及 YouTube、Instagram、Spotify 和 Bilibili 等網站的部分分享識別碼。例如 `https://example.com/search?q=coffee&utm_source=newsletter#results` 會變成 `https://example.com/search?q=coffee#results`，搜尋詞和片段仍指向相同結果。

## 清理後的網址會保留什麼？

工具會保留路徑、片段，以及保留的查詢參數之寫法、編碼和順序，包括 YouTube 時間戳記和不熟悉的網站參數。含有 `X-Amz-Signature` 或 `sig` 等常見簽章欄位的網址會保持原樣，因為更改查詢可能導致無法存取。不支援的網址及其他非空白行也會保留原輸入。
