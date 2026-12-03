## 將 Outlook PST 資料夾轉換為 MBOX

選擇或拖入 Outlook 資料檔（`.pst`），選擇「收件匣」或「寄件備份」等郵件資料夾，然後按一下**匯出為 MBOX**。檔案準備好後，下載產生的 `.mbox` 檔案。每個 MBOX 包含所選資料夾內的郵件。若要移轉子資料夾，請選取該資料夾並再次匯出。你可以先從較小的資料夾開始，在新的郵件應用程式中檢查結果，再移轉其餘郵件。

如果還沒有 PST，請開啟 Windows 版傳統 Outlook，選擇**檔案 → 開啟及匯出 → 匯入/匯出 → 匯出至檔案 → Outlook 資料檔 (.pst)**，然後選擇要備份的資料夾。如果之後需要逐一匯出子資料夾，請勾選包含子資料夾。如果已有 PST 備份，可直接在這裡開啟。

## 將 MBOX 匯入 Apple Mail 或 Thunderbird

- **Mac 上的 Apple Mail：**在「郵件」中選擇**檔案 → 輸入信箱**，選擇 **mbox 格式的檔案**，然後選擇下載的檔案。在側邊欄的**輸入**下找到匯入的郵件，再將其移至所需信箱。
- **Thunderbird：**安裝 [ImportExportTools NG 附加元件](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/)。在**本機資料夾**下，以右鍵按一下目的資料夾，開啟附加元件的選單，選擇匯入 MBOX 檔案的選項。

也可以先用 [MBOX 檢視器](../mbox-viewer/)檢查郵件，再進行匯入。如果需要個別的郵件檔案，請使用 [MBOX 轉 EML 轉換器](../mbox-to-eml-converter/)。

## 郵件匯出保留哪些內容

MBOX 在單一檔案中儲存多封郵件。轉換器從 PST 重建每封郵件，包括可用的已儲存日期、可閱讀的純文字和 HTML，以及隨郵件儲存的附件。聯絡人、行事曆項目和工作仍保留在 PST 中；Outlook 類別和規則仍保留在 Outlook 中。儲存的時間戳記會以 UTC 寫入。嵌入的 Outlook 項目以及僅以 RTF 格式儲存本文的郵件可能不完整。如果轉換器回報內容缺失，請在將匯出結果作為備份之前，將受影響的資料夾與原始檔案核對。

瀏覽器會在你的裝置上讀取 PST 並建立 MBOX。轉換現有封存檔時，無須登入或安裝 Outlook。對於大型封存檔，建議先從一個較小的郵件資料夾開始。如果你有 OST 快取，請先從 Outlook 匯出 PST。
