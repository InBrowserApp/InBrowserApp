## 将 PNG 转成 macOS 图标

打开一张静态 PNG，也可以使用带透明区域的图片。生成的各尺寸图标都是正方形，并保留透明区域。对于长方形图片，选择完整显示会用透明区域补齐边缘，选择居中裁剪会裁掉多余部分，让图片填满正方形。下载前可查看小尺寸图标是否清晰。

## 在一个 ICNS 文件中包含标准和 Retina 尺寸

ICNS 包含 16、32、128、256 和 512 点的图标，每种尺寸都有标准和 Retina 版本。最大的 Retina 版本为 1024 × 1024 像素。macOS 会根据使用场景和显示屏选取合适的版本。使用约 1024 × 1024 像素的源图片有助于保留大尺寸图标的细节。[Apple 图标集参考](https://developer.apple.com/library/archive/documentation/Xcode/Reference/xcode_ref-Asset_Catalog_Format/IconSetType.html)

## 保存 ICNS 文件

下载 `.icns` 文件，并将它用在需要 ICNS 图标的 macOS 工作流程中。浏览器直接从 PNG 生成文件，也可以在其他操作系统上制作。源图片在本地处理。
