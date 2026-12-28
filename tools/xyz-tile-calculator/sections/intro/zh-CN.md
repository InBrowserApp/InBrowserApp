## 根据经纬度查找 XYZ 瓦片

按纬度、经度顺序输入十进制度坐标并选择缩放级别。要检查离线缓存条目，请切换到 XYZ 瓦片标签页，粘贴 `18/232798/103246.png` 这样的路径。计算器使用 Web Mercator，不会请求地图图像。

例如，东京坐标 `35.6590699, 139.7006793` 在缩放级别 18 对应 `18/232798/103246`。同一地区的 TMS 路径为 `18/232798/158897`。使用 [MBTiles 查看器](/zh-CN/tools/mbtiles-viewer/)或 [PMTiles 查看器](/zh-CN/tools/pmtiles-viewer/)检查归档。

## 为什么 XYZ 和 TMS 的行号不同？

缩放级别 `z` 下，世界有 `2^z` 列和同样数量的行。列号向东增加。XYZ 行从北缘开始向南增加。全球 Web Mercator TMS 网格从南边计数，因此 `TMS y = 2^z − 1 − XYZ y`。

四叉键编码每一级四个象限中的路径，其长度等于缩放级别。请保留前导零。缩放级别为零时唯一瓦片为 `0/0/0`，四叉键为空。

## 如何读取边界

中心是投影空间中点转换成的经纬度。边界框按西、南、东、北顺序列出 WGS84 度数。需要投影坐标米数时，请使用[坐标转换器](/zh-CN/tools/epsg-coordinate-transformer/)。

内部边界上的点归属于东侧或南侧瓦片。经度 −180° 使用第一列，+180° 使用最后一列。超过约 ±85.051129° 的纬度会被裁剪到 Web Mercator 正方形边缘。参见 [OpenStreetMap 瓦片公式](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames)。
