## 建立含 UTM 參數的活動連結

貼上到達網址，再填寫廣告活動欄位。選擇 **複製網址**，即可將產生的連結貼到電子報、廣告或社群貼文。選擇 **使用範例**，可查看原本就含有查詢參數和網址片段的網址會如何處理。

## 選擇廣告活動參數

Google Analytics 建議用 `utm_source` 指出流量來源，`utm_medium` 表示媒介，並用 `utm_campaign` 記錄廣告活動名稱。以電子報為例，這三項可分別設為 `newsletter`、`email` 和 `spring_launch`。如果報表會使用廣告活動 ID 或來源平台，也可以加入。使用 `utm_term` 記錄付費搜尋關鍵字，並用 `utm_content` 區分連結或不同版本的廣告素材。[Google Analytics 廣告活動網址指南](https://support.google.com/analytics/answer/10917952)

## 保留既有的查詢參數和網址片段

填寫欄位時，工具會取代對應的 UTM 參數。欄位留空時，則會保留已有的參數。例如，若網址結尾是 `?category=shoes#featured`，工具會在加入活動參數的同時，保留原本的商品分類和網址片段。含有空格或非 ASCII 字元的值會經過網址編碼。

## 統一廣告活動命名

Analytics 可能會把 `Newsletter` 和 `newsletter` 視為兩個不同的值。請讓不同連結使用相同拼寫和大小寫。若要比較同一個活動中的不同連結位置，請維持相同的廣告活動名稱，並使用不同的內容值，例如 `header_button` 與 `footer_link`。
