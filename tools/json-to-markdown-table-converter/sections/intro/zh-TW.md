## 將 JSON 陣列轉為 Markdown 表格

貼上物件陣列或開啟 UTF-8 JSON 檔案。每個物件成為一列，陣列後面出現的欄位也會產生欄。檢查預覽後，可將 Markdown 複製到 GitHub README、議題或拉取請求，也可下載 `.md` 檔案。

例如 `[{"name":"Maya","score":0},{"name":"Leo"}]` 會產生 `name` 和 `score` 兩欄、兩列。Maya 的分數是 `0`，Leo 缺少該欄位，因此儲存格為空。明確的 `null` 顯示為文字 `null`，大型數字 ID 的數字保持完整。

## 巢狀欄位與陣列

開啟展開時，`{"contact":{"city":"Oslo"}}` 會產生名為 `contact.city` 的欄。鍵名本身的點用反斜線標記，以區別於巢狀路徑。關閉展開時，物件保留為精簡 JSON。陣列一律保留在一個儲存格中。

如果回應將紀錄包在 `data` 等欄位中，請只複製該陣列。可先用 [JSON 格式化工具](/zh-TW/tools/json-formatter/)檢查結構。

## Markdown 字元如何處理？

轉換器會逸出直線和格式字元，使 `A|B` 等值保持在一個儲存格中。字串中的換行變成 `<br>`。預覽顯示資料，自動連結等呈現細節取決於目標平台。要調整對齊方式或編輯儲存格，可使用 [Markdown 表格編輯器](/zh-TW/tools/markdown-table-editor/)。

處理在瀏覽器中進行。輸入限制為 64 KiB、50 欄及 2,000 個資料儲存格，包括空白儲存格。
