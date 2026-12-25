## 如何從 HTML 擷取連結

貼上文章、導覽選單或電子郵件範本的原始碼，或開啟不超過 2 MiB 的 UTF-8 HTML 檔案。擷取器依文件順序列出連結，包括重複項目。它在本機讀取標記，不載入圖片、執行指令碼或開啟連結。

選擇**複製 URL**，每行複製一個目的地。選擇**下載 CSV**，可在試算表中一起檢視目的地、連結文字和 `rel` 值。重複連結可讓您比較同一目的地使用的標籤。

## 將相對連結轉換為完整 URL

例如，貼上以下連結，並將 `https://example.org/docs/start` 輸入為原始網頁 URL。

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

目的地為 `https://example.org/prices`，連結文字為 `Pricing`，關係為 `nofollow`。如果 HTML 中的第一個 `<base href>` 有效，則優先使用它。沒有基底位址時，相對連結保持原樣。

## 包含哪些連結？

擷取器讀取 `<a>` 和 `<area>` 上非空白的 `href` 值，包括網頁連結、片段、電子郵件和電話連結。它略過 `javascript:` 和 `data:` 等其他配置。圖片連結可以使用替代文字。標籤來自原始碼，可能與算繪後的網頁不同。

僅由指令碼建立的連結不會出現在靜態 HTML 中。純文字或 Markdown 請使用[從文字中擷取網址](/zh-TW/tools/url-extractor/)。要閱讀周圍段落，請使用 [HTML 轉文字轉換器](/zh-TW/tools/html-to-text-converter/)。
