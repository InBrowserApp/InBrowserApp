## 打开视频和样式字幕

选择视频和与之匹配的 `.ass` 或 `.ssa` 文件，或将它们拖入查看器。视频使用浏览器内置的播放功能，因此支持的格式和编解码器取决于浏览器。**试用示例**会打开 Big Buck Bunny 预告片的一段短片段及一条示例字幕轨道。你的文件保留在浏览器中。

## 检查时间、位置和效果

播放视频或在时间轴上跳转，查看特定时刻的字幕。预览使用 libass 渲染 Advanced SubStation Alpha 和 SubStation Alpha 样式，包括对齐、位置、描边、阴影、移动和淡入淡出。请在画面明亮和昏暗的部分都检查字幕文字。[ASS 格式指南](https://github.com/libass/libass/wiki/ASS-File-Format-Guide)

## 匹配字幕文件使用的字体

选择**添加字体**，打开字幕所用的本地 `.ttf`、`.otf`、`.woff` 或 `.woff2` 文件。渲染器也可以使用字幕文件中嵌入的字体。如果所需字体不可用，渲染器会使用替代字体，这可能改变换行和位置。如果较旧字幕显示乱码，请更改**字幕编码**以匹配原始文件。[JASSUB 字体处理方式](https://github.com/ThaUnknown/jassub#understanding-font-management)
