## 比較兩個 APK 檔案的權限

在**較舊的 APK**中選擇較早的建置版本，在**較新的 APK**中選擇較新的建置版本。工具會讀取兩個 APK 中的 AndroidManifest.xml，顯示套件名稱與版本。請檢查新增和移除的權限、既有宣告的變更及未變更的數量。使用**交換 APK**反轉比較，或使用**複製差異**儲存文字摘要。

## 讀取 Android 權限宣告的變更

報告會比較透過 `<uses-permission>` 及其 API 專用變體要求的權限。例如，只有較新的 APK 要求 `android.permission.CAMERA` 時，該權限會列為新增。權限名稱相同，宣告仍可能改變，例如變更 `maxSdkVersion` 上限，或將 `usesPermissionFlags` 設為 `neverForLocation`。SDK 專用宣告 `<uses-permission-sdk-23>` 從 Android API 等級 23 起適用。

## 使用比較結果檢查 Android 更新

請使用同一應用程式的 APK 來檢查版本更新。套件名稱和版本有助於確認選取的檔案。報告顯示這兩個 APK 資訊清單中的宣告；Android 會依裝置版本、系統政策和使用者選擇決定實際授予的權限。檔案在瀏覽器中讀取，無須安裝應用程式。
