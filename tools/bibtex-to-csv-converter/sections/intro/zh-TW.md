## 在 Excel 或 Google Sheets 中開啟 BibTeX 檔案

從 Zotero 或 JabRef 將文獻庫匯出為 UTF-8 編碼的 `.bib` 檔案，或使用 LaTeX 專案的文獻庫。將檔案拖放至此，檢查預覽並下載 CSV。匯入時使用逗號作為分隔符號。將識別碼欄設為文字以保留前導零。

每筆紀錄依原順序產生一列。重複的引用鍵保留在不同列中。轉換器在瀏覽器中執行，支援最大 10 MiB 的檔案和最多一百萬個儲存格的表格。

## BibTeX 欄位如何處理？

對於以 `@article{parks2024,` 開頭的紀錄，前兩欄分別是值為 `parks2024` 的 `citation_key` 和值為 `article` 的 `entry_type`。欄位名稱會轉為小寫欄標題。`author = {Lee, Kim and Costa, Ana}` 這樣的欄位會成為包含 **Lee, Kim and Costa, Ana** 的單一儲存格。缺少的欄位留白。

簡單值的外層大括號或引號會被移除。內部大括號、LaTeX 指令、巨集名稱及以 `#` 連接的運算式會保留為文字。轉換器略過註解、`@string` 定義和 `@preamble` 區塊。它不會展開巨集或繼承其他紀錄的欄位。前置單引號可保護可能被試算表視為公式的文字。

## 篩選文獻回顧的參考文獻

依年份或關鍵字篩選，新增篩選決定欄，並使用 [CSV 重複項目移除器](../csv-duplicate-remover/) 檢查重複的 DOI。分享前檢查備註和附件路徑。保留原始文獻庫以供引用。

對於 RIS 匯出檔，請使用 [RIS 轉 CSV 轉換器](../ris-to-csv-converter/)。若要建立格式化的參考文獻清單，請使用 [參考文獻轉換器](../bibliography-converter/)。
