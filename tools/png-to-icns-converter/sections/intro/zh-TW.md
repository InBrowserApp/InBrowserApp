## 將 PNG 轉成 macOS 圖示

開啟一張靜態 PNG，也可以使用含透明區域的圖片。產生的各尺寸圖示都是正方形，並會保留透明區域。如果原圖是長方形，選擇完整置入會用透明區域補齊邊緣，選擇置中裁切則會裁去多餘部分，讓圖片填滿正方形。下載前可以確認圖示縮小後是否清楚。

## 在同一個 ICNS 檔案中包含標準與 Retina 尺寸

ICNS 包含 16、32、128、256 和 512 點的圖示，每種尺寸都有標準與 Retina 版本。最大的 Retina 版本為 1024 × 1024 像素。macOS 可依使用情境和顯示器選擇適合的版本。使用約 1024 × 1024 像素的原圖有助於保留大尺寸圖示的細節。[Apple 圖示集參考](https://developer.apple.com/library/archive/documentation/Xcode/Reference/xcode_ref-Asset_Catalog_Format/IconSetType.html)

## 儲存 ICNS 檔案

下載 `.icns` 檔案，並在 macOS 工作流程需要 ICNS 圖示時使用。瀏覽器直接從 PNG 產生檔案，在其他作業系統上也能製作。來源圖片在本機處理。
