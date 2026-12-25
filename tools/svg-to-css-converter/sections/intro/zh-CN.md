## 将 SVG 用作 CSS 背景

粘贴 `<svg>` 元素，选择 `background-image`，然后将声明复制到 CSS 规则中。如果根元素没有 SVG 命名空间，转换器会自动添加。预览显示的是原始图像，尚未应用页面的尺寸或遮罩。

要把示例中的图标用作按钮背景，设置 `background-repeat: no-repeat;`、`background-position: center;` 和 `background-size: 24px 24px;`，即可显示一个居中的图标。保留 SVG 的 `viewBox`，以便按预期缩放。

## 为什么数据 URL 中有 %23？

数据 URL 将图像嵌入样式表。`data:image/svg+xml,` 之后的部分是经过百分号编码的 UTF-8。字面字符 `#` 表示 URL 片段的开始，因此颜色 `#2563eb` 会变成 `%232563eb`。引号和换行符也会被编码。如果只需要 URL，而不需要 CSS 属性或 `url()` 包装，请选择“数据 URL”。

## 使用遮罩更改图标颜色

作为背景加载的 SVG 是独立图像，不会继承周围的文字颜色。对于单色图标，将 `mask-image` 复制到设置了宽高的元素上，再添加 `background-color: currentColor;`、`mask-size: contain;` 和 `mask-repeat: no-repeat;`。不透明区域显示元素的颜色，透明区域则将其隐藏。

小型、自包含的图标效果最佳。在图像模式下，外部字体和链接的图像可能不可用。编码不会移除脚本，也不能让不可信的 SVG 安全地插入 HTML。使用 [SVG 优化器](/zh-CN/tools/svg-optimizer/)缩小源文件，或使用[文件转数据 URI 转换器](/zh-CN/tools/file-to-data-uri-converter/)生成 Base64 文件 URL。
