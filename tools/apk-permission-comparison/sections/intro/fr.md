## Comparer les autorisations de deux fichiers APK

Choisissez la version antérieure dans **Ancien APK** et la plus récente dans **Nouvel APK**. L’outil lit AndroidManifest.xml dans les deux APK et affiche leurs noms de package et versions. Examinez les autorisations ajoutées ou supprimées, les déclarations modifiées et le nombre inchangé. Utilisez **Inverser les APK** pour inverser la comparaison et **Copier les différences** pour enregistrer un résumé textuel.

## Lire les changements de déclarations d’autorisations Android

Le rapport compare les autorisations demandées avec `<uses-permission>` et ses variantes propres aux API. Une autorisation comme `android.permission.CAMERA` apparaît parmi les ajouts si seul le nouvel APK la demande. Une autorisation peut garder son nom tout en changeant de déclaration, par exemple par modification de la limite `maxSdkVersion` ou définition de `usesPermissionFlags` sur `neverForLocation`. La déclaration `<uses-permission-sdk-23>` s’applique à partir du niveau d’API Android 23.

## Examiner une mise à jour Android avec la comparaison

Utilisez des APK de la même application pour examiner une mise à jour. Les noms de package et versions permettent de confirmer votre sélection. Le rapport montre les déclarations des manifestes APK. Android détermine les autorisations effectivement accordées selon la version de l’appareil, les règles système et les choix de l’utilisateur. Les fichiers sont lus dans le navigateur sans installer les applications.
