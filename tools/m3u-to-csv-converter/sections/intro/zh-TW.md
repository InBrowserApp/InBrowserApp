## 將播放清單轉換為試算表

開啟 UTF-8 編碼的 M3U 或 M3U8 檔案，查看前十個項目。下載 CSV 後，可在 Excel 或 LibreOffice 中按長度排序曲目、檢查重複路徑或比較頻道群組。不以 `#` 開頭的每個非空白行都提供一個位置。轉換器保留原始順序和重複項目。

例如，`#EXTINF:183,Evening walk` 後面是 `Music/walk.flac` 時，該列包含標題 Evening walk、該相對路徑和 183 秒的長度。沒有中繼資料的普通路徑會使標題和長度留空。移動檔案後，可使用 [M3U 路徑轉換器](/zh-TW/tools/m3u-path-converter/)更新資料夾名稱。

## 包含哪些 IPTV 欄位？

CSV 使用七欄。`title`、`location`、`group` 和 `duration_seconds` 後面依序是 `tvg-id`、`tvg-name` 和 `tvg-logo`。標題可包含逗號。`-1` 等負長度表示長度未知，長度欄位留空。標誌網址以文字匯出。

轉換器讀取項目上的 `group-title`，並支援使用 `#EXTGRP` 為一組連續頻道分組。空的群組指令或明確的群組標題會結束前一群組。播放器選項和其他註解會省略。包含 `#EXT-X-` 指令的 HLS 資訊清單描述的是串流，無法在此轉換。一般播放清單中的頻道仍可能指向 HLS 網址。

## 在 Excel 中開啟 CSV

以逗號為分隔符號，將 CSV 作為 UTF-8 匯入。將 ID 和位置欄設定為文字，以保留前導零並防止自動轉換。類似公式的儲存格會用單引號保護。分享前請檢查私人路徑和存取權杖。檔案保留在瀏覽器中，不會連線至媒體網址。

使用 [CSV 編輯器](/zh-TW/tools/csv-editor/)移除敏感欄位，或使用 [CSV 轉 XLSX 轉換器](/zh-TW/tools/csv-to-xlsx-converter/)建立活頁簿。
