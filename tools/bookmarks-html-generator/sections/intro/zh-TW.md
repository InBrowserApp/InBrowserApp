## 將網址清單轉成瀏覽器書籤

每行貼上一個完整網址，或開啟 UTF-8 編碼的 TXT、CSV 或 TSV 檔案。純網址清單會以各網址作為書籤標題。若要為連結命名並整理至資料夾，請從 Excel 或 Google Sheets 複製包含標題列的表格。

### 將 CSV 轉換成含資料夾的書籤

欄名使用 `URL`、`Title` 和 `Folder`，順序不限。只有 `URL` 必填。欄位可用逗號、分號或定位字元分隔。在逗號分隔的檔案中，含逗號的標題須以雙引號括住。

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

這會建立 Work 資料夾，內含 News 和一個存放指南的 Reading 子資料夾。資料夾名稱之間使用 `/`，最多 20 層。資料夾留空時，書籤位於頂層。相同路徑會共用資料夾。重複網址會保留，讓同一資源能出現在不同資料夾。

### 匯入下載的 HTML 檔案

下載 `bookmarks.html` 前，請檢查略過的記錄。只接受不含內嵌登入資訊的完整 HTTP 和 HTTPS 網址。預覽最多顯示 50 個書籤，下載檔案包含所有接受的書籤，採用 Netscape Bookmarks HTML 格式。

在桌面版 Chrome 或 Edge 中，開啟書籤或我的最愛管理員，選擇從 HTML 檔案匯入。在 Firefox 中，開啟管理書籤，選擇匯入及備份，再選擇從 HTML 匯入書籤。重複匯入可能產生重複項目。

若要從筆記收集網址，可以[從文字擷取網址](/zh-TW/tools/url-extractor/)。匯入前如需檢查試算表，請開啟 [CSV 編輯器](/zh-TW/tools/csv-editor/)。
