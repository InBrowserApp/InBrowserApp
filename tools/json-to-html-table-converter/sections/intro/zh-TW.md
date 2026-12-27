## 將 JSON 陣列轉換為 HTML 表格

貼上物件陣列或開啟 UTF-8 編碼的 JSON 檔案。每個物件會成為一列，每個欄位會成為欄標題。如果 API 回應將清單包在 `data` 等欄位中，請使用 [JSON 格式化工具](../json-formatter/) 找出並複製該陣列。

例如，`[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` 會產生兩列三欄。Maya 的分數仍為 `0`；Leo 缺少分數，因此儲存格為空白。明確的 `null` 會顯示為文字。較長的數字 ID 會保留所有數字。

## 巢狀欄位如何變成欄

開啟展開功能時，`{"contact":{"city":"Oslo"}}` 會建立名為 `contact.city` 的欄。欄位名稱中原有的點號會加上反斜線，以區分不同路徑。關閉展開功能可將每個巢狀物件保留為精簡的 JSON。陣列一律保留在同一個儲存格中。

## 複製表格或下載頁面

檢查預覽後，將 `<table>` 片段複製到報告或部落格文章的 HTML 原始碼中。欄標題使用 `<th scope="col">`，讓螢幕閱讀器能將標題與資料儲存格關聯。轉換器將 `A&B` 寫成 `A&amp;B`，把標籤視為文字，並將換行轉成 `<br>`。表格外觀由網站的 CSS 控制。

下載獨立的 HTML 檔案後，可直接在瀏覽器中開啟。如需用於 README，請使用 [JSON 轉 Markdown 表格](../json-to-markdown-table-converter/)。如需處理試算表儲存格，請使用 [CSV 轉 HTML 表格](../csv-to-html-table-converter/)。

轉換在本機進行。限制為 64 KiB 的 UTF-8 輸入、50 欄及 2,000 個資料儲存格（含空白儲存格）。
