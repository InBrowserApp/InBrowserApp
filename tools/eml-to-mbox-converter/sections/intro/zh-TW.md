## 將一批 EML 檔案轉換為 MBOX

一個 EML 檔案儲存一封郵件；一個 MBOX 檔案則包含整個信箱的郵件，方便您一起移轉一批匯出的郵件。選擇或拖入 `.eml` 檔案，選取**轉換為 MBOX**，然後下載一個 `.mbox` 檔案。轉換會在瀏覽器中進行。

## 封存檔包含的內容

工具依選擇順序保留每封可讀取郵件的標頭、內文和 MIME 附件。它使用 mboxrd 格式，對郵件內文中可能被誤認為郵件分隔符的行進行跳脫處理。如果有無法讀取的檔案，結果會列出略過的檔名，讓您在匯入前核對每封郵件。

## 匯入 MBOX 檔案

在 Apple 郵件中，選擇**檔案 → 輸入信箱**，然後選擇 **mbox 格式的檔案**。在 Thunderbird 中，[ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) 附加元件可將 MBOX 檔案匯入本機資料夾。請將匯入的郵件數量與下載面板中的數量進行核對。
