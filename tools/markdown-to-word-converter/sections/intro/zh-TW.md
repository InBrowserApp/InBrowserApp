## 如何將 Markdown 轉換為 Word

將 Markdown 貼到編輯器中，或選擇**開啟 Markdown 檔案**，載入 UTF-8 編碼的 `.md`、`.markdown`、`.mdown` 或 `.txt` 檔案。選擇**下載 DOCX**之前可以編輯原始文字。產生的檔案可在 Microsoft Word、LibreOffice Writer 或 Google Docs 中開啟並繼續編輯。選擇**試用範例**可查看包含清單和表格的簡短專案筆記在 Markdown 中的寫法。

## DOCX 會保留哪些內容

Markdown 標題會轉換成 Word 標題，方便依章節瀏覽或在 Word 中建立目錄。清單、引用、連結、粗體、斜體、圍欄程式碼區塊和 GitHub 風格的表格仍可編輯。例如，`## 會議記錄`會變成第二層標題，`**待辦事項**`會變成粗體文字。頁面配置和文字排版由 Word 決定。

Base64 編碼的 PNG、JPEG、GIF 和 BMP 圖片可以直接嵌入 DOCX。相對路徑或遠端圖片會替換為其 Markdown 替代文字（若有）。原始 HTML 會保留為文字。Mermaid 圖表和 LaTeX 公式等擴充內容會保留為原始文字。

## 搭配使用 Markdown 和 Word

轉換器在瀏覽器中建立 DOCX，在本機處理文字，不會存取外部圖片網址。使用 [Markdown 預覽器](../markdown-previewer/)檢查原始文字，或使用 [DOCX 轉 Markdown 轉換器](../docx-to-markdown-converter/)處理現有的 Word 文件。
