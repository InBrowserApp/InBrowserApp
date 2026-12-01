## 将 IGES 模型转换为 STEP

打开 `.igs` 或 `.iges` 文件，也可以选择**试用 IGES 示例**。转换开始时，转换器会加载 Open CASCADE CAD 引擎并生成 `.step` 文件，也称为 STP。选择**下载 STEP**，即可将文件导入 CAD 应用或发送给使用 STEP 的人。模型始终保留在您的设备上。

IGES 和 STEP 是用于在应用之间共享模型的中性 CAD 交换格式。STEP 以 CAD 几何图形保存可传输的曲线、曲面、壳和实体。导出主要保留几何形状和拓扑关系。原生 CAD 特征历史和 IGES 图纸标注仍保留在源文件中。

## 保持实际尺寸

转换器读取 IGES 文件声明的长度单位，并以毫米写入 STEP 坐标。例如，宽 2 英寸的零件在导出文件中仍为 50.8 mm。包含开放曲面的 IGES 文件可以导出为曲面。成功传输的实体仍保持为实体几何图形。

## 检查转换后的 STEP

使用 [STEP 查看器](../step-viewer/)打开下载的文件，检查形状和整体尺寸。转换前可使用 [IGES 查看器](../iges-viewer/)检查源文件。如果需要用于网页显示的轻量模型，[STEP 转 GLB 转换器](../step-to-glb-converter/)可以将 STEP 转换为网格。[Open CASCADE 数据交换文档](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
