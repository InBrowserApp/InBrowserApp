## 將 SVG 用作 CSS 背景

貼上 `<svg>` 元素，選擇 `background-image`，再將宣告複製到 CSS 規則中。若根元素沒有 SVG 命名空間，轉換器會自動加入。預覽顯示原始圖片，尚未套用頁面的尺寸或遮罩。

若要將範例中的圖示用作按鈕背景，設定 `background-repeat: no-repeat;`、`background-position: center;` 和 `background-size: 24px 24px;`，即可顯示一個置中的圖示。保留 SVG 的 `viewBox`，讓它依預期縮放。

## 為什麼資料 URL 中有 %23？

資料 URL 將圖片嵌入樣式表。`data:image/svg+xml,` 後面的部分是經過百分比編碼的 UTF-8。字面字元 `#` 代表 URL 片段的開頭，因此顏色 `#2563eb` 會變成 `%232563eb`。引號和換行也會編碼。如果只需要 URL，而不需要 CSS 屬性或 `url()` 包裝，請選擇「資料 URL」。

## 使用遮罩變更圖示顏色

作為背景載入的 SVG 是獨立圖片，不會繼承周圍的文字顏色。對於單色圖示，將 `mask-image` 複製到已設定寬高的元素上，再加入 `background-color: currentColor;`、`mask-size: contain;` 和 `mask-repeat: no-repeat;`。不透明區域會顯示元素的顏色，透明區域則會隱藏它。

小型、自包含的圖示效果最佳。在圖片模式下，外部字型和連結的圖片可能無法使用。編碼不會移除指令碼，也不能讓不受信任的 SVG 安全地插入 HTML。使用 [SVG 最佳化工具](/zh-TW/tools/svg-optimizer/)縮小原始檔，或使用[檔案轉資料 URI 轉換器](/zh-TW/tools/file-to-data-uri-converter/)產生 Base64 檔案 URL。
