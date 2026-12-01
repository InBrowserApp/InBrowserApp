## 如何对比两个 APK 的权限

在 **旧版 APK** 中选择较早的构建，在 **新版 APK** 中选择较新的构建。工具会读取两个 APK 的 AndroidManifest.xml，显示包名、版本、新增和移除的权限、声明变化以及未变化的权限数量。可以选择 **交换两个 APK** 来反向对比，也可以用 **复制差异** 保存文本摘要。

## 如何读懂 Android 权限声明变化

报告对比通过 `<uses-permission>` 及其 API 专用变体申请的权限。例如，只有新版 APK 申请 `android.permission.CAMERA` 时，这项权限会出现在新增列表。权限名称相同，声明也可能有变化，例如调整 `maxSdkVersion` 上限，或把 `usesPermissionFlags` 设为 `neverForLocation`。使用 `<uses-permission-sdk-23>` 声明的权限从 Android API 级别 23 起适用。

## 用权限对比检查 Android 应用更新

要查看版本升级的变化，请选择同一应用的两个 APK。界面显示的包名和版本可以帮助确认文件。报告显示这两个 APK 清单中的声明。Android 会根据设备版本、系统策略和用户选择决定实际授权。文件都在浏览器本地读取，无需安装应用。
