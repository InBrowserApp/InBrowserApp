## 如何將 Chrome 瀏覽紀錄匯出為 CSV？

在 Google Takeout 選擇 Chrome 並包含瀏覽紀錄。下載並解壓縮封存檔，再選取 Chrome 資料夾中的歷史紀錄 JSON。檔名常為 `History.json`，但轉換器尋找的是 `Browser History` 陣列，因此檔名可以不同。它無法讀取 ZIP、Chrome 個人資料庫或 Google 我的活動匯出檔。

確認預覽後下載 CSV。每次瀏覽依原始順序產生一列，重複瀏覽仍分開保留。在 Excel 或其他試算表中，可依 `hostname` 分組計數，或依 `visited_utc` 排序還原時間順序。瀏覽次數不代表網頁停留時間。

## 欄位代表什麼？

- `visited_utc` 將 `time_usec` 從 Unix 紀元起算的微秒轉換。例如 `1704067200123456` 變成 `2024-01-01T00:00:00.123456Z`。請將兩欄作為文字匯入 Excel，以保留所有數字。
- `hostname` 保留子網域。`https://docs.example.org/guide` 的主機名稱是 `docs.example.org`。無法辨識主機的網址會留白，也不計入不重複主機名稱數。
- `title` 和 `url` 識別網頁。`page_transition` 描述 Chrome 記錄的瀏覽方式，例如 `LINK` 或 `TYPED`；缺少的標題和轉換類型留白。

## 瀏覽紀錄是否保密？

處理在本機執行，不會擷取網頁或網站圖示，也不輸出用戶端 ID。UTF-8 CSV 使用逗號，並在可能像公式的文字前加單引號。完整網址及標題可能包含搜尋字詞、私人文件連結或帳戶資訊，分享前請檢查。

已儲存的我的最愛可使用[書籤轉 CSV](/zh-TW/tools/bookmarks-to-csv-converter/)。分享前若要篩選列，請在 [CSV 編輯器](/zh-TW/tools/csv-editor/)開啟結果。
