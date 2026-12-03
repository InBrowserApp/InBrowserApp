## 上傳前檢查 Google Shopping Feed

開啟 Google Merchant Center 產品檔案或貼上內容。檢查工具支援以定位字元分隔的文字及 Google RSS 或 Atom XML。您也可以先檢查 CSV 資料，再將其儲存為供 Merchant Center 使用的定位字元分隔檔案。選擇 **試用範例**，查看缺少的屬性和錯誤連結如何顯示。檔案會在瀏覽器中處理。

## 修正欄位、價格、供應情形和連結

每個產品都需要專屬的 `id` 和基本屬性，包括名稱、說明、產品連結、圖片連結、價格和供應情形。屬性名稱請使用英文，多字名稱使用底線，例如 `image_link`。報告會標示試算表列或 XML 項目，並在有產品 ID 時顯示該 ID。

價格請寫成 `19.99 USD`，使用小數點和三位英文字母的貨幣代碼。供應情形請使用 `in_stock`、`out_of_stock`、`preorder` 或 `backorder`。預購和缺貨待補產品須新增 `availability_date`。請使用完整的 HTTP 或 HTTPS 連結，並將網址中的空格編碼為 `%20`。

## 再次檢查修正後的 Feed

編輯原始檔案，再重新開啟或貼上更新後的資料，然後選擇 **檢查 Feed**。文字檔案的第 1 列是標題列。XML 產品會依檔案順序編號。

這些檢查涵蓋 Feed 內容和連結語法。Merchant Center 也會比較 Feed 和產品網頁，並套用適用於您的市場、類別及帳戶的規則。相關規定與其他屬性請參閱 [Google 產品資料規格](https://support.google.com/merchants/answer/7052112?hl=en)。
