## 从一张图片生成应用图标

打开一张静态 PNG、JPG 或 WebP 图片。使用约 1024 × 1024 像素的方形图片，有助于保留 iOS 图标的细节。如果 PNG 图案周围有透明区域，可以更灵活地调整背景。选择背景色并调整图案大小，同时对照查看 iOS 和 Android 图标预览。工具会将整张图片居中放置，并保持原始宽高比。预览中的圆角和圆形近似展示两个平台对图标应用遮罩后的效果。

## 将 iOS 图标添加到 Xcode

ZIP 中的 `ios/AppIcon.appiconset` 文件夹包含一张不透明的 1024 × 1024 PNG 和 `Contents.json`。将该文件夹复制到目标的 `Assets.xcassets` 中，并选择 AppIcon 作为应用图标集。Xcode 会从这一张图片生成各设备所需的尺寸。下载包提供资产目录使用的默认图标。如需另外制作分层的 Liquid Glass 图标，请使用 Icon Composer。[Apple 的 Xcode 资产目录指南](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## 将启动器图标添加到 Android Studio

请移除对应文件夹中资源名相同的现有启动器图标文件，包括扩展名不同的文件（例如 WebP）。将 `android/res` 的内容复制到应用模块的 `src/main/res` 文件夹。ZIP 提供五种像素密度的资源，包含旧版设备使用的方形和圆形启动器图标，以及 Android 8 及更高版本自适应图标所用的独立前景和背景资源。工具将图案放在中央安全区域内，使它在不同启动器遮罩下都能显示。源图片带有透明区域时，所选背景色会透过自适应图标的前景显示。请在应用清单中使用 `@mipmap/ic_launcher`。如果项目指定了圆形图标，再使用 `@mipmap/ic_launcher_round`。[Android 自适应图标指南](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## 上传 Google Play 商店详情页图标

在 Play 管理中心的商店详情页中使用 `google-play/icon-512.png`。这是一张带有所选背景色、未应用遮罩的 512 × 512 PNG。Google Play 会自行添加圆角。工具会在浏览器中生成并下载 ZIP。[Google Play 图标规范](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
