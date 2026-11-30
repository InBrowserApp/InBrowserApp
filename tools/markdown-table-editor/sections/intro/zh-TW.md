## 如何建立 Markdown 表格

在第一列輸入各欄標題，再依需要新增列或欄。設定各欄的對齊方式後，將產生的 Markdown 複製到 GitHub README，或支援 GitHub Flavored Markdown 的文件頁面或筆記。

```markdown
| Item     | Quantity |
| -------- | -------: |
| Notebook |        2 |
| Pen      |        5 |
```

## 將試算表儲存格或 CSV 轉成 Markdown

從 Excel 或 Google 試算表選取並複製一個範圍，開啟「匯入表格」，再選擇「試算表儲存格（TSV）」。若資料以逗號分隔，請選擇「CSV」。第一列將作為標題列。你也可以載入現有 Markdown 文件中第一個位於最外層的表格。匯入和編輯都在你的瀏覽器中進行。

## 格式與對齊

儲存格支援粗體、連結和程式碼等行內 Markdown 語法。編輯器會替直線符號（|）加上跳脫字元，讓它保留在儲存格內。匯入的 CSV 或試算表儲存格若含換行，會轉成 HTML 換行標籤。選擇「預設」時，對齊方式由顯示 Markdown 的工具決定。
