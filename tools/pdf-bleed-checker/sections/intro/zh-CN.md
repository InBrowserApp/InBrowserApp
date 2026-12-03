## 印刷前检查 PDF 出血和成品尺寸

打开印刷用 PDF，根据印刷厂的要求设置最小出血。工具检查每页四边，并将成品宽高与第 1 页比较。启用**仅显示需检查的页面**，即可找出尺寸不一致、印刷框未定义或出血低于最小值的页面。选择页面可查看测量值和页面框示意图。PDF 始终留在浏览器中。

## PDF 页面框的含义

**TrimBox** 标示预定裁切范围并确定成品尺寸。**BleedBox** 标示出血区域的外边界。**MediaBox** 是完整的 PDF 页面，可能包含裁切标记和出血之外的空间。**CropBox** 定义 PDF 查看器通常显示的区域。缺少 TrimBox 或 BleedBox 时，PDF 默认使用 CropBox；如果 CropBox 也不存在，则使用 MediaBox。检查器会标明这些默认值，以便区分明确导出的设置。

## 查看各边出血

210 × 297 mm 的 A4 TrimBox 居中放在 216 × 303 mm 的 BleedBox 内，四边各有 3 mm 出血。即使两个框的尺寸不变，移动任一框也会改变各边的出血量。将各边测量值与印刷厂的要求比较。示意图只显示页面框的几何关系；请打开 PDF 本身，确认需要印到边缘的背景或图像已延伸至出血区。

如果页面需要修改，请在源文件中调整文档尺寸或出血设置，重新导出包含印刷框的 PDF，然后再次检查。

[Adobe Acrobat 印刷制作工具](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
