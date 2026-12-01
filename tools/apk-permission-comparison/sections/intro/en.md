## Compare the permissions in two APK files

Choose the earlier build under **Older APK** and the later build under **Newer APK**. The tool reads AndroidManifest.xml in both APKs and shows their package names and versions. Review added and removed permissions, changes to existing declarations, and the number that stayed the same. Use **Swap APKs** to reverse the comparison and **Copy differences** to save a text summary.

## Read changes to Android permission declarations

The report compares permissions requested with `<uses-permission>` and its API-specific variants. A permission like `android.permission.CAMERA` appears under added when only the newer APK requests it. A permission can also keep its name while changing its declaration, for example by changing the `maxSdkVersion` limit or setting `usesPermissionFlags` to `neverForLocation`. The SDK-specific declaration `<uses-permission-sdk-23>` applies from Android API level 23.

## Use the comparison to review an Android update

Use APKs from the same app to review a version update. The package names and versions help confirm what you selected. The report shows what these APK manifests declare. Android determines actual grants based on the device version, system policy, and user choices. The files are read in your browser without installing either app.
