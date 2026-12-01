## 用一張圖片製作 App 圖示

開啟一張靜態 PNG、JPG 或 WebP 圖片。使用約 1024 × 1024 像素的正方形圖片，有助於保留 iOS 圖示的細節。如果 PNG 圖案周圍有透明區域，就能更靈活地調整背景。選擇背景色彩並調整圖案大小，同時比對 iOS 和 Android 圖示的預覽效果。工具會將整張圖片置中，並維持原始長寬比。預覽中的圓角和圓形呈現兩個平台套用圖示遮色片後的大致效果。

## 將 iOS 圖示加入 Xcode

ZIP 中的 `ios/AppIcon.appiconset` 資料夾包含一張不透明的 1024 × 1024 PNG 和 `Contents.json`。將資料夾複製到目標的 `Assets.xcassets`，並選擇 AppIcon 做為 App 圖示集。Xcode 會從這一張圖片產生各裝置所需的尺寸。下載內容提供資產目錄使用的預設圖示。若要另外製作分層的 Liquid Glass 圖示，請使用 Icon Composer。[Apple 的 Xcode 資產目錄指南](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## 將啟動器圖示加入 Android Studio

請移除對應資料夾中資源名稱相同的現有啟動器圖示檔案，包括副檔名不同的檔案（例如 WebP）。將 `android/res` 的內容複製到 App 模組的 `src/main/res` 資料夾。ZIP 提供五種像素密度的資源，包含舊版裝置使用的方形和圓形啟動器圖示，以及 Android 8 以上版本的自動調整圖示所用的獨立前景和背景資源。工具將圖案放在中央安全區域內，讓各種啟動器遮色片都能顯示圖案。來源圖片含透明區域時，可以透過自動調整圖示的前景看到所選背景色彩。請在 App 資訊清單中使用 `@mipmap/ic_launcher`。如果專案指定了圓形圖示，也請使用 `@mipmap/ic_launcher_round`。[Android 自動調整圖示指南](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## 上傳 Google Play 商店資訊圖示

在 Play 管理中心的商店資訊中使用 `google-play/icon-512.png`。這是一張採用所選背景色彩且未套用遮色片的 512 × 512 PNG。Google Play 會在顯示時套用圓角。工具會在瀏覽器中產生並下載 ZIP。[Google Play 圖示規格](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
