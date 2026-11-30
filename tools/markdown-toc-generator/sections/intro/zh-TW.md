## 如何產生 Markdown 目錄

貼上 README 的內容，或開啟本機的 Markdown 檔案。編輯文件時，附連結的清單會同步更新。複製目錄並貼到 Markdown 文件的開頭附近。預設會排除 H1，避免將文件主標題列入目錄。長文件可將最深標題層級設為 H3，讓目錄更精簡。Markdown 內容會留在你的瀏覽器中。

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## GitHub 標題連結的運作方式

目錄會取用以井字號開頭的標題，以及在下一行用等號或連字號標示的標題。程式碼區塊內的標題會略過。GitHub 風格的連結會保留非拉丁字母，並在重複的錨點後加上數字。切換目錄顯示的標題層級，連結仍會指向相同的章節。重新命名或調整標題順序後，請重新產生目錄。
