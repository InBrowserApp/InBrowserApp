## 將 GeoPackage 轉換為 GeoJSON

開啟 `.gpkg` 檔案並選擇向量圖層或屬性表。工具會在地圖上預覽空間圖徵，並將所選資料產生為 GeoJSON FeatureCollection。支援的圖層座標會轉換為 WGS 84 經緯度。屬性表匯出為幾何為 null 的圖徵。

## 將 GeoJSON 轉換為 GeoPackage

開啟使用 WGS 84 座標的 `.geojson` 或 `.json` 檔案。可以使用 FeatureCollection、單一 Feature 或獨立幾何。工具會建立包含一個向量圖層的 GeoPackage，可在桌面 GIS 軟體中開啟。檔案包含幾何、屬性和 WGS 84 座標參考系統定義。

## 座標和屬性如何儲存

幾何具有 Z 座標時，轉換會保留海拔。GeoJSON 匯出使用經度、緯度和選填的海拔表示座標。GeoJSON 屬性中的物件和陣列會在 GeoPackage 中儲存為 JSON 文字。GeoPackage 欄位中的二進位資料會在 GeoJSON 中儲存為 Base64 文字。衝突或保留的屬性名稱會調整為適合 GeoPackage 欄位的名稱。原始 GeoJSON 圖徵 ID 保存在獨立欄位中。大型圖層的預覽可能只顯示部分圖徵，下載檔案則包含完整的所選圖層。

## 不需上傳即可轉換檔案

兩個轉換方向都在瀏覽器中執行。試用範例，查看包含多個圖層的 GeoPackage；也可以開啟自己的檔案並下載結果。
