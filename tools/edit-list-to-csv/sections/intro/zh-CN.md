## 为后期制作生成剪辑列表

选择 CMX 3600 EDL 或 Final Cut Pro FCPXML 文件。如果使用 EDL，请选择导出该文件时的项目帧率。核对预览和已跳过的条目后，选择 **下载 CSV**，即可将剪辑列表交给调色、声音后期或制片团队。文件在浏览器中处理。

## 查看入点和出点

源入点和出点标明使用了素材的哪一部分。时间线入点和出点标明片段在剪辑中的位置。出点指最后一帧结束后的边界，片段时长按时间线计算。CSV 会保留 EDL 时间码和卷名。对 FCPXML 来说，若原文件的时间值能按其声明的帧率对齐到整帧，CSV 就会显示帧时间码，并在单独的列中保留精确的秒数。

## 支持哪些剪辑类型？

CMX 3600 事件行保留原剪辑代码。对于 Final Cut Pro 项目，可以导出直接引用素材的片段，包括连接到受支持的素材片段或间隙的片段。如果无法解析复合片段、多机位片段、同步片段或变速片段的素材和时间信息，工具会把它们列为已跳过的条目。如果打开的是 FCPXML 文件包，请选择包内的 XML 文件。交接时可用剪辑列表对照原工程核查。

[Adobe EDL 导出指南](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apple FCPXML 时间属性参考](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
