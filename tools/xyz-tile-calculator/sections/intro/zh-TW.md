## 根據經緯度尋找 XYZ 圖磚

依緯度、經度順序輸入十進位度座標並選擇縮放層級。要檢查離線快取項目，請切換至 XYZ 圖磚分頁，貼上 `18/232798/103246.png` 這類路徑。計算機使用 Web Mercator，不會請求地圖影像。

例如，東京座標 `35.6590699, 139.7006793` 在縮放層級 18 對應 `18/232798/103246`。同一區域的 TMS 路徑為 `18/232798/158897`。使用 [MBTiles 檢視器](/zh-TW/tools/mbtiles-viewer/)或 [PMTiles 檢視器](/zh-TW/tools/pmtiles-viewer/)檢查封存檔。

## 為什麼 XYZ 和 TMS 的列號不同？

縮放層級 `z` 下，世界有 `2^z` 欄和相同數量的列。欄號向東增加。XYZ 列從北緣開始向南增加。全球 Web Mercator TMS 網格從南邊計數，因此 `TMS y = 2^z − 1 − XYZ y`。

四叉鍵編碼每一層四個象限中的路徑，其長度等於縮放層級。請保留前導零。縮放層級為零時唯一圖磚為 `0/0/0`，四叉鍵為空。

## 如何讀取邊界

中心是投影空間中點轉換成的經緯度。邊界框依西、南、東、北順序列出 WGS84 度數。需要投影座標公尺值時，請使用[座標轉換器](/zh-TW/tools/epsg-coordinate-transformer/)。

內部邊界上的點歸屬東側或南側圖磚。經度 −180° 使用第一欄，+180° 使用最後一欄。超過約 ±85.051129° 的緯度會裁切至 Web Mercator 正方形邊緣。參閱 [OpenStreetMap 圖磚公式](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames)。
