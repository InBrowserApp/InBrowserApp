## 印刷前檢查 PDF 出血與成品尺寸

開啟印刷用 PDF，依印刷廠規格設定最小出血。工具會檢查每頁四邊，並將成品寬高與第 1 頁比較。啟用**只顯示需檢查的頁面**，找出尺寸不一致、印刷框未定義或出血低於最小值的頁面。選取頁面即可查看測量值與頁面框示意圖。PDF 始終留在瀏覽器中。

## PDF 頁面框的意義

**TrimBox** 標示預定裁切範圍並決定成品尺寸。**BleedBox** 標示出血區的外邊界。**MediaBox** 是完整的 PDF 頁面，可能包含裁切標記及出血範圍以外的空間。**CropBox** 定義 PDF 檢視器通常顯示的區域。缺少 TrimBox 或 BleedBox 時，PDF 預設使用 CropBox；如果 CropBox 也不存在，則使用 MediaBox。檢查器會標示這些預設值，以便辨識明確匯出的設定。

## 查看各邊出血

210 × 297 mm 的 A4 TrimBox 置中於 216 × 303 mm 的 BleedBox 內，四邊各有 3 mm 出血。即使兩個框的尺寸不變，移動任一框也會改變各邊的出血量。請將各邊測量值與印刷廠的要求比較。示意圖只顯示頁面框的幾何關係；請開啟 PDF 本身，確認需要印到邊緣的背景或圖片已延伸至出血區。

如果頁面需要修改，請在原始檔中調整文件尺寸或出血設定，重新匯出包含印刷框的 PDF，然後再次檢查。

[Adobe Acrobat 印刷製作工具](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
