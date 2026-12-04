## 如何在线打开 EXR 或 HDR 图像

选择或拖入 OpenEXR（.exr）或 Radiance HDR（.hdr）文件，也可以试用示例。查看器会显示图像格式和原始像素尺寸。进入全屏可更大范围地查看渲染图、合成通道或环境贴图。

## 通过曝光检查高光和阴影

向左移动曝光滑块可查看明亮区域的细节，向右移动可提亮暗部。每调整一档，预览使用的光照强度会加倍或减半。重置曝光可返回 0 EV。图像会映射到屏幕以供查看，源文件保持不变。

## 支持的 HDR 格式

OpenEXR 存储浮点图像通道，常用于视觉特效和渲染。Radiance HDR 以 RGBE 形式存储高动态范围 RGB 数值，常用于环境照明。对于包含多个部分的 OpenEXR 文件，查看器显示第一个图像部分。预览解码和曝光调整均在浏览器中本地进行。[OpenEXR 格式文档](https://openexr.com/en/latest/TechnicalIntroduction.html)
