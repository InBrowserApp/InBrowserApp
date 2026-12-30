## 如何將 Trello 看板匯出為 CSV

在 Trello 開啟看板選單，選擇**列印、匯出和分享**，然後匯出 JSON。儲存檔案並在此開啟，檢查預覽後下載 CSV。若有工作區 ZIP，請先解壓縮其中一個看板的 JSON 檔案。

[Trello 匯出指南](https://support.atlassian.com/trello/docs/exporting-data-from-trello/)說明看板成員可以匯出 JSON。Trello 內建的 CSV 匯出需要 Premium 工作區。本轉換器在本機讀取檔案，不連接您的帳號。

## 每列包含什麼

每列依檔案順序代表一張卡片。例如 Review 清單中指派給 Ana 和 Sam 的卡片仍佔一列，成員姓名在同一儲存格中以分號分隔。清單和成員依 ID 比對，未比對到的 ID 仍會顯示。沒有名稱的標籤在有顏色時使用其顏色。

CSV 使用英文欄名，包含描述、卡片 ID、連結、開始和截止日期、截止日期完成狀態及最近活動。日期保留原始時區。已封存卡片也包含在內。分別篩選 `Card archived` 和 `List archived`，以排除已封存卡片及位於已封存清單中的卡片。

## 分享試算表之前

沒有可用名稱的卡片會被略過。留言、附件、自訂欄位和檢查清單項目不包含在內。CSV 用於報告，不能還原看板。可能被解讀為試算表公式的文字會加上前導單引號。

分享前可在 [CSV 編輯器](../csv-editor/)檢查私人描述和成員姓名，或[移除敏感欄位](../csv-column-redactor/)。要製作 Excel 活頁簿，請[將 CSV 轉為 XLSX](../csv-to-xlsx-converter/)。
