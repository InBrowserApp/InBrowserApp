## 將 YouTube 觀看記錄匯出到 Excel

在 Google Takeout 中選擇「YouTube 和 YouTube Music」並包含紀錄。如果希望時間戳記更容易排序，請選擇 JSON。下載並解壓縮封存檔，從紀錄資料夾中選擇 `watch-history.json` 或 `watch-history.html`。檔名可能經過翻譯。請選擇觀看記錄，而不是搜尋紀錄。

檢查預覽後下載 CSV。在 Excel 中以 UTF-8、逗號分隔符號匯入，將 ID 和時間欄設為文字以保留原始值。如需 Excel 活頁簿，請使用 [CSV 轉 XLSX](../csv-to-xlsx-converter/)。

## 每列代表什麼？

每個包含可辨識 YouTube 影片連結的項目依檔案順序產生一列。同一影片觀看三次會產生三列。依 `video_id` 分組可統計重複觀看，依 `channel` 分組可查看最常出現的頻道。觀看記錄不表示觀看了多久。

- `watched_at` 保留匯出時間。JSON 通常包含 UTC 時間戳記，HTML 可能顯示本地日期和時區。
- `video` 保留 HTML 中的連結標題或 JSON 中記錄的活動文字，後者可能包含「已觀看」等字詞。`video_url` 保留連結。
- 缺少 `channel` 和 `channel_url` 時相應欄位留空。沒有可用影片連結的項目，包括部分已移除的影片，會被略過。

## 分享 CSV 之前

轉換器在本機執行，從不開啟連結。可能被試算表辨識為公式的內容會加上單引號前綴（`video_id = '-abcdefghij`）。標題和連結仍可能暴露個人興趣，分享前請在 [CSV 編輯器](../csv-editor/)中檢查檔案。
