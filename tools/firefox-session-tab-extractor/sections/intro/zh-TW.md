## 如何找到 Firefox 瀏覽狀態備份？

如果開啟 Firefox 後發現分頁不見了，請先試試「歷史 → 回復先前的瀏覽狀態」。若手邊有備份，又想保留目前的視窗，可以把備份中的網址擷取成書籤。工具只會讀取你選擇的檔案，不會更動 Firefox 設定檔。

在電腦版 Firefox 的網址列輸入 `about:support`，開啟設定檔資料夾。在 `sessionstore-backups` 中尋找 `recovery.jsonlz4`、`recovery.baklz4` 或 `previous.jsonlz4` 等檔案。Firefox 關閉時，設定檔資料夾中也可能有 `sessionstore.jsonlz4`。重新啟動 Firefox 前，請先將檔案複製到安全的位置，以免新的瀏覽狀態覆寫備份。

## 可以找回哪些分頁的網址？

選取一份備份副本，或選擇未壓縮的 Firefox 瀏覽狀態 JSON 檔。預覽最多顯示 20 個分頁。備份中的每個視窗都有各自的編號資料夾，例如 `Firefox 1`。假設你在同一分頁依序瀏覽 A、B 和 C，接著回到 B，結果中就只會出現 B。若兩個分頁都停在 B，就會產生兩筆書籤。

匯出時會依分頁順序保留 HTTP 與 HTTPS 連結，略過瀏覽器內部頁面、本機檔案及含有登入資訊的網址。已關閉的分頁與視窗、隱私視窗，以及各分頁的其他瀏覽紀錄都不會匯出。HTML 檔無法還原登入狀態、表單內容或分頁群組。

## 如何開啟找回的網頁？

下載 `bookmarks.html`，在 Firefox 中依序選擇「管理書籤 → 匯入及備份 → 自 HTML 匯入書籤」。匯入會新增書籤，重複匯入會產生重複項目。網頁標題和網址可能含有個人資訊，請妥善保管備份與 HTML 檔，避免公開分享。

`bookmarkbackups` 裡的檔案存放的是書籤，沒有開啟中的分頁資訊。請使用 [Firefox 書籤轉 HTML 轉換器](/zh-TW/tools/firefox-bookmarks-to-html-converter/)處理這類檔案。若要用試算表整理找回的連結，可用[書籤轉 CSV 工具](/zh-TW/tools/bookmarks-to-csv-converter/)轉換下載的 HTML 檔。
