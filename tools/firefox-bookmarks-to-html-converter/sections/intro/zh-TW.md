## 尋找備份

開啟 `about:support` 的 Firefox 設定檔資料夾，在 `bookmarkbackups` 尋找如 `bookmarks-2026-04-15_120_example.jsonlz4` 的檔案，先複製備份。手動備份的 `.json` 也可使用；`recovery.jsonlz4` 是分頁工作階段檔，不適用。

## 轉換與匯入

選擇或拖入備份，檢查數量和預覽，下載 HTML。預覽最多顯示 20 個連結；所有支援的連結、重複項目和資料夾層級均保留。在 Firefox 選擇 **管理書籤 → 匯入及備份 → 從 HTML 匯入書籤**。[匯入 HTML](https://support.mozilla.org/zh-TW/kb/import-bookmarks-html-file)會新增書籤；[還原](https://support.mozilla.org/zh-TW/kb/restore-bookmarks-from-backup-or-move-them)會取代現有書籤。重複匯入可能產生重複項目。Chrome 和 Edge 也可匯入 HTML。

## 保留的內容

保留資料夾順序、標題、HTTP 和 HTTPS 網址及有效的 Firefox 建立日期。略過分隔線、內部搜尋、其他網址協定及含憑證的連結；不保留標籤、關鍵字和圖示。檔案在本機處理；網址可能含個人資訊或存取權杖，請妥善保管兩個檔案。

使用下載的 HTML 在[書籤轉 CSV](../bookmarks-to-csv-converter/)查看連結。Chromium 的 `Bookmarks` 或 `Bookmarks.bak` 請使用 [Chrome 書籤轉 HTML](../chrome-bookmarks-to-html-converter/)。
