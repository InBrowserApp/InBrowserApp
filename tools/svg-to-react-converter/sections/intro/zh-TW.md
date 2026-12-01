## 將 SVG 程式碼轉成 React 元件

從設計工具複製 SVG 程式碼，或開啟 `.svg` 檔案。試用範例，看看漸層和有描邊的路徑如何寫成 React 元件。轉換時會保留 `viewBox`、圖形，以及漸層、遮罩和剪裁路徑等定義。程式碼會使用 `className`、`strokeWidth` 和 `fillRule` 等 React 屬性名稱。行內 CSS 宣告會轉成 `style` 物件。

## 選擇 JSX 或 TSX 並使用元件

為元件取個名稱，例如 `ArrowIcon`。JavaScript 專案可選擇 JSX。TypeScript 專案可選擇 TSX，產生的 SVG props 帶有型別定義。複製程式碼，或下載為 `.jsx` 或 `.tsx` 檔案。元件採預設匯出。匯入 React 專案後，就能將 `className`、`width`、`height` 或 `aria-label` 等 props 傳給根 SVG 元素。產生的程式碼適用於新版 JSX 轉換。

## 檢查內嵌樣式與參照

轉換會在瀏覽器中完成。預覽會將 SVG 顯示為圖片，外部字型與圖片可能無法顯示。產生元件時會略過指令碼、行內事件處理函式、編輯器中繼資料，以及 `foreignObject` 內嵌的 HTML。SVG 中的 ID 與樣式表選擇器會照原樣保留。如果同一頁面中的多個 SVG 使用相同名稱，或要重複呈現含有 ID 的元件，請為 ID 與 CSS 選擇器使用不同的名稱。
