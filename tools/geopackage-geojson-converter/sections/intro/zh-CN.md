## 将 GeoPackage 转换为 GeoJSON

打开 `.gpkg` 文件并选择矢量图层或属性表。工具会在地图上预览空间要素，并将所选数据生成为 GeoJSON FeatureCollection。受支持的图层坐标会转换为 WGS 84 经纬度。属性表导出为几何为空的要素。

## 将 GeoJSON 转换为 GeoPackage

打开使用 WGS 84 坐标的 `.geojson` 或 `.json` 文件。可以使用 FeatureCollection、单个 Feature 或独立几何。工具会创建包含一个矢量图层的 GeoPackage，可在桌面 GIS 软件中打开。文件包含几何、属性和 WGS 84 坐标参考系统定义。

## 坐标和属性如何存储

几何具有 Z 坐标时，转换会保留海拔。GeoJSON 导出使用经度、纬度和可选的海拔表示坐标。GeoJSON 属性中的对象和数组会在 GeoPackage 中存储为 JSON 文本。GeoPackage 字段中的二进制数据会在 GeoJSON 中存储为 Base64 文本。冲突或保留的属性名称会调整为适合 GeoPackage 列的名称。原始 GeoJSON 要素 ID 保存在单独的列中。大图层的预览可能只显示部分要素，下载文件则包含完整的所选图层。

## 无需上传即可转换文件

两个转换方向都在浏览器中运行。试用示例，查看包含多个图层的 GeoPackage；也可以打开自己的文件并下载结果。
