## Prepare app icons from one image

Open a still PNG, JPG, or WebP. A square image around 1024 × 1024 pixels gives the iOS icon more detail. A PNG with transparent space around the artwork gives you more control over the background. Choose a background color and adjust the artwork size while comparing the iOS and Android previews. The tool centers the entire image and keeps its proportions. The rounded shapes in the previews approximate how the platforms mask icons.

## Add the iOS icon to Xcode

The ZIP contains an `ios/AppIcon.appiconset` folder with an opaque 1024 × 1024 PNG and `Contents.json`. Copy it into your target’s `Assets.xcassets` and select AppIcon as the app icon set. Xcode generates device sizes from the single image. The download supplies the default icon for an asset catalog. Use Icon Composer for a separate layered Liquid Glass icon. [Apple’s Xcode asset catalog guide](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Add the launcher icons to Android Studio

Remove any existing launcher icon files with the same names in the corresponding folders, even if their extensions differ, such as WebP. Copy the contents of `android/res` into your app module’s `src/main/res` folder. The ZIP provides five densities, square and round launcher icons for older devices, and separate foreground and background resources for adaptive icons on Android 8 and later. The tool fits the artwork into the central safe area so different launcher masks can reveal it. A transparent source lets the chosen background show through the adaptive foreground. For the app manifest, use `@mipmap/ic_launcher` and, if your project specifies a round icon, `@mipmap/ic_launcher_round`. [Android’s adaptive icon guide](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Upload the Google Play listing icon

Use `google-play/icon-512.png` in the Play Console store listing. It is an unmasked 512 × 512 PNG with the selected background. Google Play applies its own corner rounding. The tool creates and downloads the ZIP in your browser. [Google Play icon specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
