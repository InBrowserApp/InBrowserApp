## 在哪裡找到 Firefox 書籤備份

在 Firefox 開啟 `about:support` 並找到設定檔資料夾。開啟 `bookmarkbackups`，複製書籤消失前日期的 `.jsonlz4` 檔案。也可以使用收藏庫中手動建立的 `.json` 備份。工作階段復原檔包含分頁，不能在此使用。

## 不回復整個備份即可匯入 HTML

選擇備份，檢查預覽並下載 HTML 檔案。在 Firefox 開啟「管理書籤」，再選擇「匯入及備份」及「自 HTML 匯入書籤」。[匯入 HTML](https://support.mozilla.org/en-US/kb/import-bookmarks-html-file)會新增書籤，可能產生重複項目。[回復備份](https://support.mozilla.org/en-US/kb/restore-bookmarks-from-backup-or-move-them)則會取代現有書籤。

## HTML 包含什麼

預覽最多顯示 20 筆書籤。下載的 HTML 檔案包含所有支援的連結、標題和有效的新增日期。

轉換器保留 HTTP 和 HTTPS 連結、資料夾順序及重複項目，略過內部查詢和包含登入憑證的連結。不轉移標籤、圖示和分隔線。轉換在此瀏覽器中進行。網址可能包含私人資訊，請妥善保管兩個檔案。

使用[書籤轉 CSV 轉換器](../bookmarks-to-csv-converter/)在試算表中檢查匯出的連結。Chromium 設定檔請使用 [Chrome 和 Edge 轉換器](../chrome-bookmarks-to-html-converter/)。
