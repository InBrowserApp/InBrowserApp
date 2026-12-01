## 将 SVG 代码转换为 React 组件

从设计工具复制 SVG 代码，或打开一个 `.svg` 文件。试用示例可以看到渐变和带描边的路径如何写成 React 组件。转换会保留 `viewBox`、图形以及渐变、蒙版和剪切路径等定义。代码使用 React 的属性名，例如 `className`、`strokeWidth` 和 `fillRule`。内联 CSS 声明会转换为 `style` 对象。

## 选择 JSX 或 TSX 并使用组件

为组件取一个名称，例如 `ArrowIcon`。JavaScript 项目可以选 JSX。TypeScript 项目可以选 TSX，生成的 SVG props 带有类型定义。复制代码，或下载 `.jsx` 或 `.tsx` 文件。组件采用默认导出。导入 React 项目后，可以向根 SVG 元素传入 `className`、`width`、`height` 或 `aria-label` 等 props。生成的代码适用于新版 JSX 转换。

## 检查嵌入样式和引用

转换在浏览器中进行。预览以图片形式显示 SVG，外部字体和图片有时无法显示。生成组件时会省略脚本、内联事件处理程序、编辑器元数据以及 `foreignObject` 中嵌入的 HTML。SVG 中的 ID 和样式表选择器会原样保留。如果同一页面中的多个 SVG 共用这些名称，或者需要渲染含 ID 的组件的多个实例，请为 ID 和 CSS 选择器指定唯一名称。
