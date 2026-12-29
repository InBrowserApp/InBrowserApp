## 如何將瀏覽紀錄匯出為 CSV

請使用自己桌面瀏覽器設定檔的副本。先找到設定檔資料夾，完全關閉該瀏覽器後再複製資料庫。否則近期瀏覽紀錄可能仍保存在獨立的預先寫入日誌中。重新開啟此工具並選擇副本。

- **Chrome 或 Edge** — 在 `chrome://version` 或 `edge://version` 找到個人資料路徑（Profile Path）。從該資料夾複製沒有副檔名的 `History` 檔案。
- **Firefox** — 開啟 `about:support` 並找到設定檔資料夾。複製 `places.sqlite`。只匯出瀏覽紀錄，不匯出書籤。

Google Takeout JSON 檔案請使用 [Chrome 瀏覽紀錄轉 CSV](../chrome-history-to-csv-converter/)。匯出的書籤 HTML 請使用[書籤轉 CSV](../bookmarks-to-csv-converter/)。

## 每一列代表什麼？

每次記錄的瀏覽佔一列，最新的排在前面。兩次瀏覽同一頁會產生兩列。標題來自網頁記錄，可能在瀏覽後改變。瀏覽紀錄顯示網頁開啟時間，而非停留多久。

轉換器會處理 Chromium 和 Firefox 使用的不同起始日期。例如 `visited_utc` 可能顯示為 `2024-01-01T00:00:00.123456Z`。在 Excel 中將該欄匯入為文字，以保留六位小數。依 `hostname` 分組可計算各主機的瀏覽次數。

## 分享 CSV 之前

資料庫留在此瀏覽器中。CSV 包含完整網址，可能含有搜尋詞、私人連結或帳戶詳細資料。分享前請在 [CSV 編輯器](../csv-editor/)檢查 `url` 和 `title` 欄位。可能被試算表解讀為公式的文字會加上單引號前綴。
